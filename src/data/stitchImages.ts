// Exact hotlinked Stitch image URLs paired with local high-resolution fallbacks.
export interface MediaAsset {
  key: string;
  primary: string;
  fallback: string;
  /** Optional framing adjustment applied only when using the local fallback crop */
  fallbackClassName?: string;
}

export const MEDIA_ASSETS = {
  hero_lifestyle: {
    key: "hero_lifestyle",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrDqDph439Hh-VQY_LdivEVofEk3elXpDL2eSbItHwy_dgjZcVECXhOINMH5vGqgGGvt6o-WCz9mG8-Ch25WwOmwHWq0KjeWnszkn_W0LMUXgFsu-N5q0w2ZRinFpRHayralpLDTznDIykeDgBlYmi0REX1Ce56KvfUJX4MDC1QuxkHoSVpuvg-ftuqI2eGI5nGkSmTKcYxILfJxp6pFJqlxXZbwIjDIEC3bUmDyzFXTvQNYWEhL8w9uYg",
    fallback: "/src/assets/images/hero_lifestyle_1797522979199.jpg",
  },
  cat_watches: {
    key: "cat_watches",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrBsQP_ENMdFL8IACaAAmo8R8n11ilaUecnj7O8jKnrsfLwIjfksE4tFP8bbDK3eFd9zKWma0b6MrVY4GHp40kQAA6NIk_Qb-np6dCri2miquc14xn3NAKRGrhru5CGTMzPqA5PXkh1WzUvq5sAUXTYIvms8WXrm87QhaT9cQYa-MnP6WzAjWSaC9y8tCCI-rgwOTkAiocUasY8uztBBqDeFhqW1vVZgFNf1aMJdMqUbo1Mp1YA",
    fallback: "/src/assets/images/cat_watches_1797522978422.jpg",
  },
  cat_wallets: {
    key: "cat_wallets",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrBolzaCQl91gDrz-ylnBo5Xi6BWjsu9bQCESSh36-9EeumiROObCvhtTF_zHsHrfjSCCryD_jyCzK62Vh9lUArJCCdVXEiJNMjzSbrDSwTeBbA6bIhowX56gPdubfmSq-8nggOJ16MpnoSFbomIab8CGOcBqkBf1Ah8FgT5ap5xei4EsNDOtu1naX9kQFIaPls2lxqIk7aBEDRhz1bE2K6fAFN-Ud5y94w307AfMc2o0vnHBsuj",
    fallback: "/src/assets/images/cat_wallets_1797522979455.jpg",
  },
  cat_eyewear: {
    key: "cat_eyewear",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrADaZYVrW2URgfBeKiClWcaDuzTS2lSw56jFNabY7abBSYVKCLWJ6K4jQUk1TcaWE0P3_4yFWnCF1_ujIqt5KlZpvHyqglRLe0TOTts2sfY0N7Vv3PZEGIfrn5d4OHK_ByBY8c7jc3ASAB-p6oNhvSpk6DZ-6DqFqa45loctknxvTRRWOb9BtGiiWBzT17514HshDU29lNamOkRBq242skjFmOykQswM2vwFEwXV5NC3KJWVWGQ",
    fallback: "/src/assets/images/cat_eyewear_1797522981409.jpg",
  },
  cat_perfumes: {
    key: "cat_perfumes",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrDPDt8WvlJXbvL2mXIu_XkC4eTFpsNVVvM9VC3yoVbk8FWymX9u4alA1GDVrq9ODpr8kjNCsLsKX_N10B5Vu5Fnx5He5yuXSUiAVERLYS9j3V7VivJZijTc7QTqYump4KA7jaDDXSd4DI1lJNO5FLy2z3g9FU6aXBhJcsQlukdQDViK47CixDm-foIDXprwbXfHV2v3U3q-YT91EGqav6ELZD_3rJDpbCMH5UfXPgea1tKzMM68PQ",
    fallback: "/src/assets/images/cat_perfumes_1797522981616.jpg",
  },
  cat_beauty: {
    key: "cat_beauty",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrCpNy1ILjVHGSoClAO2ZfRWRMA_BDIlTJX2hy97_HfhRkqhLpbt5-ToMQ092p7_rCih-eAmwnBM1iLtNHGfUwnGNrk9QYYm7V0IngXn_L1HbfGbqfhkODEA3XAP3PkXwpzvuc6jdj6C8aCmBMNonV7kBQrhygB2lHZ0S6KSC-5kUdqerC37Faop3ZL6B5RzglXi9GzYG3KubHYCyBVBBuC8hF6NozR6SVe4-ruhm4-rSC5jDA8",
    fallback: "/src/assets/images/cat_beauty_1797522981806.jpg",
  },
  about_atelier: {
    key: "about_atelier",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrCfIneuBevbtMR0A2hF1yoODcG77d2xIo0AV2bhg3z9kF6T8-C2Az-VHrLgKHnSNbJfVNP3L5roXquinKdzSYgK0kf_vf8Dh9YmNnVfRg92A1_Zz4lLm-eU1x0bD9sdCVl_phUjoEMxlKAuvRne2f4N9b6OKm3U_qwSZn9o6Wgth2LDyaEU2KP7gWJqzB2IG8TdZrIAsmw6QuLARhoUgdy502tGP3OQ73sM33L9KTqnEA9knc029JJ-",
    fallback: "/src/assets/images/hero_lifestyle_1797522979199.jpg",
    fallbackClassName: "object-[78%_54%] scale-[1.28]",
  },
  watch_detail_alt: {
    key: "watch_detail_alt",
    primary: "https://lh3.googleusercontent.com/aida/ALJJyrB-cg3Ijul213ewbYPMaP-HTTaRso5sOxolQZTylNafbN1A0HOoK_zmd_VX9Rz59cCilLzGrNBN664teYRsz5MRVwiDeO9-oFsq_A9-1aYUdAAWgvQZbiqjCnwBHQBsg-yRsNW087278zsznCucNWUNPHFjb7CLpH3ZwV7O_zNzMIV5ETtU60Exd4brxSMKQYbzGODQqZa3z9ZLUO48b1xA9yE_e2KnhcIhXqHhsrJxqOhlGn6RVxsIr23j",
    fallback: "/src/assets/images/cat_watches_1797522978422.jpg",
    fallbackClassName: "object-[49%_53%] scale-[1.55]",
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;
