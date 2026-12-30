import { createHash } from "node:crypto";

// Public production HTML bytes and their verified substantive release times.
// Refresh only after a real release readback as described in the task result doc.
export const sitemapReleases = [
  // https://github.com/KYStr/glossquote-labs-home/pull/563
  {
    "pr": 563,
    "lastmod": "2026-12-22T08:01:20Z",
    "pages": {
      "business/website-maintenance.html": "79483abdbab5fe065f205108928ec411389910868d16ec1f626ebf0408905ec8",
      "en/business/website-maintenance.html": "92a2cc5623fccefb340fdd3b556e0ee65dab9d24a2d01ca694936e63671fda6e"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/564
  {
    "pr": 564,
    "lastmod": "2026-12-22T08:22:44Z",
    "pages": {
      "guides/metres-to-centimetres.html": "85754d10a68a6a2479893d38310fe77960ad584f78ad16e784a10e3a809b8de2"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/565
  {
    "pr": 565,
    "lastmod": "2026-12-27T19:20:23Z",
    "pages": {
      "business/index.html": "0106db7798217a5782ac75265791408fa94f76fb7a4d264a20cb48de13b3ea80",
      "business/management-courses.html": "17cd8c164ff7c9057435f0d081e69e0e97a7b45d423c757315e22e5c7e83a704",
      "business/online-marketing.html": "93f9701d40d25c692177f5c217efec4c2f30e799e5bc3d2a28e936578beecd57",
      "en/business/index.html": "c97b4417cb62a53b7b239c9beb3481740c2cfd44bbc8c765b9e222e78babea16",
      "en/business/management-courses.html": "9295b07eb703f8400e7afa1d6191391297d821af0f586d41daf1772dc583db25",
      "en/business/online-marketing.html": "37d503b5a91a1efe438ca7114fd61fb71c236f80abfbeeb0eb8911a1f1c17d2c"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/566
  {
    "pr": 566,
    "lastmod": "2026-12-27T20:13:47Z",
    "pages": {
      "business/seo.html": "3b40f813b7ada7956cae160dcf51168f3c2d0ae2b4d2cbc34d714560688b8876",
      "business/ssl.html": "45e5e4f5b43c4bcf29c0d05151b7d04ed7974a520c91b9e9cc37bfb1f7990808",
      "business/web-design.html": "4786fed3abc172c67ac383989eb64dbdc2b64d8b2757a5172a593d88e2857f8a",
      "en/business/seo.html": "379fe952ea1f9fa33d1e3e92dedef7033cc3d0f196f0519df8f7380c9a4f2a4b",
      "en/business/ssl.html": "cd3f43d2d13bd7a2acc70c2059771a8d4c10cf189cef64ee70d5a68f8b5f6ad4",
      "en/business/web-design.html": "71ee03a66a68eb6ca7a21958d53023cc12e40042195b2d552fb9858218dfeb83"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/567
  {
    "pr": 567,
    "lastmod": "2026-12-27T20:40:29Z",
    "pages": {
      "en/index.html": "9bbbd23ac0bb7658dc7fdda6cec4cc2cad0e4a62217ff30578b90234a6432300",
      "index.html": "ae3696f6ff547ce1f8cd383d2b1cb75a568b5b6e53c361a9fe67eebb551f0b31"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/568
  {
    "pr": 568,
    "lastmod": "2026-12-27T21:14:52Z",
    "pages": {
      "business/business-consulting.html": "61d449480de9dc3588aecb2aa547dcb8234a956220bc47eb977826309f43b9e4",
      "business/startup.html": "d99b44a8484b8a2efdf38ab96c4fadfa9eb684173b711bf3c4b06adc8459acce",
      "en/business/business-consulting.html": "a915c3cdab338481f4e97261f8c2a9f3894225ab7d7b81fec22b094f8d457f49",
      "en/business/startup.html": "a1eeed03508d9c0f1da211f2ac100de06d0e7a08ffe2381cd4e879ac436ee85d"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/569
  {
    "pr": 569,
    "lastmod": "2026-12-27T22:42:31Z",
    "pages": {
      "business/advertising.html": "eb2c590258f5abf4958237ff94c7c229a9f02ecded724aff9c2bab9a1baf2c17",
      "business/online-store.html": "700a94c2ae9d37945b8e09057838a8d3a15b4865b0af91ba5a2abd19f03470f1",
      "en/business/advertising.html": "4c3ab444697584e82b925411aaaeca0aebe0b3f8fe81d6cadb71a55920060552",
      "en/business/online-store.html": "2dcdccd2cf96d83115cc46aa96003b22d555e1ddcec1e106f4efd1fb2f461c96"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/571
  {
    "pr": 571,
    "lastmod": "2026-12-28T02:55:52Z",
    "pages": {
      "business/vps.html": "aaf47f6f073fb55fb4b8b238fd86fc00d3deb13f3b58c662bf73e54b20c4147e",
      "en/business/vps.html": "ec7909f3fc1d5ed8c629f5c2aee90c529b73e94c39485520f48e90b2418befb8"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/573
  {
    "pr": 573,
    "lastmod": "2026-12-29T02:20:19Z",
    "pages": {
      "business/domain-registration.html": "78d11fad941d4d7828aace79aba1e8e8c211a760925bb465491cfa1af53627a7",
      "en/business/domain-registration.html": "7f1e06cab0980708239bf40e5c58023be0f596cf14256a6f2658c49c6514e2e5"
    }
  },
  // https://github.com/KYStr/glossquote-labs-home/pull/575
  {
    "pr": 575,
    "lastmod": "2026-12-30T02:46:56Z",
    "pages": {
      "business/ecommerce.html": "dc1846b60c1499656e5dfc9f3659bd08162239853e0c8a65de7f08853bb28b24",
      "en/business/ecommerce.html": "73c551b2acb450180f1a24e29b8946fbaf3b359357631b41fe66a5dcc74a1640"
    }
  },
];

export function createSitemapLastmod(releases) {
  const records = new Map(releases.flatMap(release =>
    Object.entries(release.pages).map(([path, sha256]) => [path, { sha256, lastmod: release.lastmod }])));
  return (path, bytes) => {
    const record = records.get(path);
    if (!record || !Buffer.isBuffer(bytes)) return undefined;
    return createHash("sha256").update(bytes).digest("hex") === record.sha256 ? record.lastmod : undefined;
  };
}

export const sitemapLastmod = createSitemapLastmod(sitemapReleases);
