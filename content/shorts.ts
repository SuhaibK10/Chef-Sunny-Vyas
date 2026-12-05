// Snapshot of his YouTube Shorts (newest first), taken 2-5 Dec 2026.
// lib/youtube.ts merges live data on top, so new uploads and view counts update by themselves.
// This list is the backup if YouTube is unreachable. `recipe` links a Short to its recipe page.

export type ShortVideo = {
  id: string;
  title: string;
  views: number;
  published?: string;
  recipe?: string;
  kind?: "recipe" | "story" | "collab";
};

export const SHORTS_SEED: ShortVideo[] = [
  { id: "TakjWYGpyzg", title: "Karela Rava Fry", views: 45911, published: "2026-12-04", recipe: "karela-rava-fry" },
  { id: "Pzpp0T7mN8g", title: "That's SRK for us", views: 1638, published: "2026-12-02", kind: "story" },
  { id: "4_XFSxZYNRo", title: "Marichi Annam", views: 13659, published: "2026-12-01", recipe: "marichi-annam" },
  { id: "wLLo18PWRvI", title: "Kara Vadai", views: 563, published: "2026-11-21", recipe: "kara-vadai" },
  { id: "0F79do4Nuak", title: "Pohe ke Laddoo", views: 1311, published: "2026-11-19", recipe: "pohe-ke-laddoo" },
  { id: "PQ8i9aQeAks", title: "Hing wale Moong", views: 796, published: "2026-11-17", recipe: "hing-wale-moong" },
  { id: "8hfiDWu0Jvs", title: "Padwal ke Pakode", views: 783, published: "2026-11-15", recipe: "padwal-ke-pakode" },
  { id: "E3Oz_ZmOTFE", title: "Aloo Rassa", views: 3461, published: "2026-11-13", recipe: "aloo-rassa" },
  { id: "PIT2EUUTWwE", title: "Veg Kabab Pav", views: 914, published: "2026-11-11", recipe: "veg-kabab-pav" },
  { id: "9Ql6sXrZHgY", title: "Bhapa Begun", views: 1906, published: "2026-11-09", recipe: "bhapa-begun" },
  { id: "fbQ_b8XuXGM", title: "Pudine ki Chutney", views: 1381, published: "2026-11-07", recipe: "pudine-ki-chutney" },
  { id: "x2Pq52v7SFI", title: "Vakili", views: 1961, published: "2026-11-05", recipe: "vakili" },
  { id: "ZHPfhXfTAbA", title: "Chana Chatpata", views: 1728, published: "2026-11-03", recipe: "chana-chatpata" },
  { id: "mjI4O2iPt-M", title: "Sunnyy wali Gobhi", views: 956, published: "2026-10-10", recipe: "sunnyy-wali-gobhi" },
  { id: "SEKMKmnn2sc", title: "Anardana Chutney", views: 1079, published: "2026-10-09", recipe: "anardana-chutney" },
  { id: "mkTRQ-MWC7I", title: "Papad ki Sabji", views: 448, published: "2026-10-08", recipe: "papad-ki-sabji" },
  { id: "WZZFLLd7pHc", title: "Til ka Khatta, a story", views: 2300, kind: "story" },
  { id: "H_MnSMdLtNs", title: "Mix Daal", views: 837 },
  { id: "jbvEhq3IR_0", title: "Stuffed Kantola", views: 1700 },
  { id: "OhI-I5gHuA0", title: "Cashew Milk at Home", views: 977 },
  { id: "pc-3ygpW_Es", title: "Khatte Aloo", views: 2000 },
  { id: "fEY3ZEq8liM", title: "Chilla Raita", views: 384 },
  { id: "X5NS9y4Fa28", title: "Mirsange Uddak", views: 3800 },
  { id: "5889d2reWKs", title: "Veg Bombil", views: 2700 },
  { id: "GW31-iwN01E", title: "Baingan ka Bharta", views: 1200 },
  { id: "hdTIsihm16s", title: "Soya Methi", views: 4000 },
  { id: "48H1e6Qlo0c", title: "Bhuni Simla Mirch", views: 6400 },
  { id: "49DyLcqP7U4", title: "Tisi ki Chutney", views: 620 },
  { id: "5gGftrtI6Z4", title: "Aam ka Chatpata", views: 1500 },
  { id: "DyAfMsjCgMM", title: "Cooker Pav Bhaji", views: 4000 },
  { id: "SMKMdFjAmd4", title: "Soya Korma", views: 6000 },
  { id: "6fmH2QXI26E", title: "Til wali Roti", views: 1700 },
  { id: "HxNi2-TIF8E", title: "Lachha Bhindi", views: 4500 },
  { id: "VNt9EA5cttc", title: "Mung Bhaaji", views: 3300 },
  { id: "HnY-aofDDBI", title: "Masala Munakka", views: 3900 },
  { id: "roHvERVFPU8", title: "Disano Peanut Butter", views: 2900, kind: "collab" },
  { id: "n0gCbKl_6wg", title: "Patta Gobhi Cutlets", views: 3800 },
  { id: "myuFHtgudDA", title: "Mitha Paratha", views: 2900 },
  { id: "xoi5c22bgSA", title: "Mushroom Hinga Upkari", views: 2900 },
  { id: "HY2_ghpL-SM", title: "Lobia Dosa", views: 3600 },
  { id: "RhbcKoKH13E", title: "Paan Rassam", views: 2300 },
  { id: "aTVUzAJ72pQ", title: "Chawli Dosa", views: 2800 },
  { id: "c6Cu-nEMYFk", title: "Til ki Chutney", views: 2000 },
  { id: "mAAvtfKkrk4", title: "Kacche Aam ki Launji", views: 1600 },
  { id: "yEtWoZ-VVHM", title: "Aloo Gobhi", views: 3900 },
  { id: "alyjdsQvQqI", title: "Papad Methi", views: 6300 },
];
