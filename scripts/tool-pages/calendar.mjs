import { replaceOnce } from './content.mjs';

export function calendarHtml(text, lang) {
  const en = lang === 'en';
  const anchor = en ? '<p>Adding or subtracting days' : '<p>加減天數以連續日曆日計算';
  const explanation = en ? [
    '<p><strong>How many years, months and days are between two dates?</strong> Count whole months from the earlier date. Use the same day of the month each time, or the last day if that month is shorter. Every 12 months make a year. Add the remaining days to get the full span. Swapping dates leaves this span unchanged.</p>',
    '<p>Starting on 31 January 2026, you reach one full month on 28 February. March has a 31st, so 30 March is 1 month and 30 days later. You reach 2 full months on 31 March.</p>'
  ] : [
    '<p><strong>兩個日期相隔幾年幾個月又幾天？</strong> 從較早的日期起算，每月都以原來的日期為準。當月沒有這一天，就算到月底。每滿 12 個月算 1 年，再加上剩下的天數。交換日期後，這段期間一樣長。</p>',
    '<p>從 2026 年 1 月 31 日起算，2 月 28 日滿 1 個月。3 月仍以 31 日為準，所以到 3 月 30 日相隔 1 個月又 30 天，3 月 31 日才滿 2 個月。</p>'
  ];
  return replaceOnce(text, anchor, [...explanation, anchor].join('\n            '));
}

// The injected helper receives only the two already validated parseDate values.
// Reuse the core's Gregorian validation and ordinal conversion, including year 9999.
const helper = `function calendarSpan(a, b, lang) {
  const [start, end] = a.ordinal <= b.ordinal ? [a, b] : [b, a];
  function anniversary(count) {
    const index = start.month - 1 + count;
    const year = start.year + Math.floor(index / 12);
    const month = index % 12 + 1;
    // Clamp only this target month. Always try the original day first.
    for (let day = start.day; day >= 1; day -= 1) {
      const ordinal = toOrdinal({ year, month, day });
      if (ordinal.ok) return ordinal.value;
      if (ordinal.code !== "INVALID_DATE") break;
    }
    throw new RangeError("Invalid calendar anniversary");
  }

  let months = (end.year - start.year) * 12 + end.month - start.month;
  let anchor = anniversary(months);
  if (anchor > end.ordinal) {
    months -= 1;
    anchor = anniversary(months);
  }
  const days = end.ordinal - anchor;
  const years = Math.floor(months / 12);
  if (lang === "en") {
    const unit = (n, name) => n + " " + name + (n === 1 ? "" : "s");
    const remaining = " and " + unit(days, "day");
    const total = unit(months, "full month") + remaining;
    const parts = unit(years, "year") + ", " + unit(months % 12, "month") + remaining;
    const text = "The dates are " + (years ? parts + " apart (" + total + ")." : total + " apart.");
    return { months, text };
  }
  const remaining = " 個月又 " + days + " 天";
  const total = months + remaining;
  const parts = years + " 年 " + months % 12 + remaining;
  const text = "相隔 " + (years ? parts + "，合計 " + total : total) + "。";
  return { months, text };
}

`;

export function calendarApp(text) {
  text = replaceOnce(text, 'import { parseDate, parseDays }', 'import { parseDate, parseDays, toOrdinal }');
  const init = 'export function initializeDateCalculator';
  text = replaceOnce(text, init, helper + init);
  text = replaceOnce(text, 'result = calculation.value;', `result = mode === "diff"
            ? { ...calculation.value, span: calendarSpan(parsed[0].result.value, parsed[1].result.value, document.documentElement.lang) }
            : calculation.value;`);
  text = replaceOnce(text, 'dom.resultNote.textContent = messages.direction[result.direction];',
    'dom.resultNote.textContent = result.span.text + " " + messages.direction[result.direction];');
  // The existing live region already announces short, forward day counts.
  const inclusive = '.replace("{inclusive}", String(result.inclusiveDays))';
  return replaceOnce(text, inclusive + ';', inclusive +
    '\n      + (result.span.months || result.deltaDays < 0 ? " " + result.span.text : "");');
}

// Append to the existing isolated interaction fixture without replacing its tests.
export function calendarChecks(text) {
  return text + `
for (const lang of ["zh-Hant", "en"]) {
  test(lang + " calendar spans use the original day, even after a short month", async () => {
    await withApp(lang, ({ element }) => {
      for (const [a, b, delta, zh, en] of [
        ["2026-01-31", "2026-02-28", 28, "1 個月又 0 天", "1 full month and 0 days apart"],
        ["2026-01-31", "2026-03-30", 58, "1 個月又 30 天", "1 full month and 30 days apart"],
        ["2026-01-31", "2026-03-31", 59, "2 個月又 0 天", "2 full months and 0 days apart"],
        ["2024-02-29", "2025-02-28", 365, "1 年 0 個月又 0 天，合計 12 個月又 0 天", "1 year, 0 months and 0 days apart (12 full months and 0 days)"],
        ["2025-01-15", "2026-03-17", 426, "1 年 2 個月又 2 天，合計 14 個月又 2 天", "1 year, 2 months and 2 days apart (14 full months and 2 days)"],
        ["1900-01-31", "1900-02-28", 28, "1 個月又 0 天", "1 full month and 0 days apart"],
        ["2000-01-31", "2000-02-28", 28, "0 個月又 28 天", "0 full months and 28 days apart"],
        ["0001-01-01", "0001-01-01", 0, "0 個月又 0 天", "0 full months and 0 days apart"],
        ["0001-01-01", "9999-12-31", 3652058, "9998 年 11 個月又 30 天，合計 119987 個月又 30 天", "9998 years, 11 months and 30 days apart (119987 full months and 30 days)"],
        ["9999-11-30", "9999-12-31", 31, "1 個月又 1 天", "1 full month and 1 day apart"]
      ]) {
        const span = lang === "en" ? "The dates are " + en + "." : "相隔 " + zh + "。";
        element("date-start").value = a;
        element("date-end").value = b;
        element("date-end").dispatch("change");
        for (const swap of [false, true]) {
          if (swap) element("swap-dates").dispatch("click");
          assert.equal(element("diff-result").textContent, String(swap ? -delta : delta));
          assert.equal(element("inclusive-result").textContent, String(delta + 1));
          const direction = !delta ? "same" : swap ? "backward" : "forward";
          assert.equal(element("result-note").textContent, span + " " + getMessages(lang).direction[direction]);
          if (!en.startsWith("0 full months") || (swap && delta)) {
            assert.ok(element("calculation-status").textContent.endsWith(span));
          }
        }
      }
    });
  });

  test(lang + " calendar confirmations and cleanup follow the existing day results", async () => {
    await withApp(lang, ({ element, window }) => {
      const start = element("date-start"), end = element("date-end");
      const note = element("result-note"), status = element("calculation-status");
      const marker = lang === "en" ? "The dates are " : "相隔 ";
      const valid = () => {
        start.value = "2026-01-31";
        end.value = "2026-03-30";
        end.dispatch("change");
        assert.ok(status.textContent.includes(marker));
      };
      const cleared = () => {
        assert.ok(!note.textContent.includes(marker));
        assert.ok(!status.textContent.includes(marker));
      };
      valid();
      const previous = status.textContent;
      end.value = "2026-03-31";
      end.dispatch("input");
      assert.ok(note.textContent.startsWith(marker + "2 "));
      assert.equal(status.textContent, previous);
      end.dispatch("keydown", { key: "Enter" });
      assert.ok(status.textContent.includes(marker + "2 "));
      for (const raw of ["2026-02-29", "", "0000-01-01"]) {
        valid();
        end.value = raw;
        end.dispatch("input");
        cleared();
      }
      valid();
      element("clear-input").dispatch("click");
      cleared();
      valid();
      window.dispatch("pagehide");
      cleared();
      window.dispatch("pageshow");
      cleared();
      valid();
      element("mode-offset").checked = true;
      element("mode-offset").dispatch("change");
      cleared();
      element("date-base").value = "2026-02-28";
      element("day-offset").value = "1";
      element("day-offset").dispatch("change");
      assert.equal(element("date-result").textContent, "2026-03-01");
      cleared();
    });
  });
}
`;
}
