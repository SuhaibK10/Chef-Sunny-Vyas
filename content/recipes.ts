// v1 recipe library. Phase 2 moves this into a CMS.
//
// RULE: nothing here is invented. `note` and `tips` come from his own Short captions (lightly tidied).
// Ingredients and steps appear only where he wrote them in the Short description.
// `status` tells the page what to show:
//   "full"        ingredients + method written by him
//   "ingredients" ingredients only; the method is in the Short
//   "video"       only the Short and his notes; written recipe pending from his team

export type Meal = "sabzi" | "dal" | "snacks" | "chutney" | "mithai" | "chawal" | "pav";
export type Diet = "no-onion-garlic";
export type IngredientGroup = { group?: string; items: string[] };
export type Step = { title?: string; text: string };

export type Recipe = {
  slug: string;
  title: string;
  hindi: string;
  shortId: string;
  meal: Meal;
  region?: string;
  diet: Diet[];
  note: string;
  tips?: string[];
  serveWith?: string;
  ingredients?: IngredientGroup[];
  steps?: Step[];
  status: "full" | "ingredients" | "video";
  published: string;
  coupon?: { brand: string; code: string; offer: string };
};

export const MEALS: { id: Meal; label: string; hindi: string; color: string }[] = [
  { id: "sabzi", label: "Sabzi", hindi: "सब्ज़ी", color: "#E3A21A" },
  { id: "dal", label: "Dal & Usal", hindi: "दाल", color: "#C8642E" },
  { id: "snacks", label: "Snacks", hindi: "नाश्ता", color: "#B8321E" },
  { id: "chutney", label: "Chutney", hindi: "चटनी", color: "#5E8A3A" },
  { id: "mithai", label: "Mithai", hindi: "मिठाई", color: "#8A5524" },
  { id: "chawal", label: "Chawal", hindi: "चावल", color: "#A8865A" },
  { id: "pav", label: "Pav & Street", hindi: "पाव", color: "#3B2A22" },
];

export const RECIPES: Recipe[] = [
  {
    slug: "karela-rava-fry",
    title: "Karela Rava Fry",
    hindi: "करेला रवा फ्राई",
    shortId: "TakjWYGpyzg",
    meal: "sabzi",
    diet: [],
    note: "Ek to karelon se pyar karna shuru kar do, hehe. Aur imli na daalni ho to? Iss sawal ka jawab hai nimbu ka juice. Baaki sab masale basic hain, par preparation badhiya hai.",
    tips: ["No imli at home? Use nimbu ka juice for the khatta."],
    status: "video",
    published: "2026-12-04",
  },
  {
    slug: "marichi-annam",
    title: "Marichi Annam",
    hindi: "मरीचि अन्नम",
    shortId: "4_XFSxZYNRo",
    meal: "chawal",
    region: "Andhra Pradesh",
    diet: [],
    note: "Marichi Annam is special and close to my heart: the prasadam of Tirumala Tirupati, made at home. 5 ingredients se banegi recipe, par itni comforting hogi ye aapko banakar pata chalega.",
    tips: ["Sabse important hai ghee. Ghee zyada jayega, par saara texture aur taste wahi banata hai."],
    status: "video",
    published: "2026-12-01",
    coupon: { brand: "Anveshan", code: "SUNNYVYAS18", offer: "18% off on the Anveshan website and app" },
  },
  {
    slug: "kara-vadai",
    title: "Kara Vadai",
    hindi: "कारा वडाई",
    shortId: "wLLo18PWRvI",
    meal: "snacks",
    region: "Tamil Nadu",
    diet: [],
    note: "Sabko khilaiye aur khud bhi khaiye. Garma garam zyada acche lagte hain.",
    serveWith: "Nariyal ki hari ya safed chutney",
    status: "video",
    published: "2026-11-21",
  },
  {
    slug: "pohe-ke-laddoo",
    title: "Pohe ke Laddoo",
    hindi: "पोहे के लड्डू",
    shortId: "0F79do4Nuak",
    meal: "mithai",
    diet: [],
    note: "Hardly 5 minute mein banne wale laddoo, saal bhar mein kabhi bhi banaiye. Ek glass paani aur ek laddoo se bhookh bhar jayegi aur poshan bhi milega. Chai chadha dena, jab tak chai banegi, laddoo bhi ban jayenge.",
    ingredients: [
      {
        items: [
          "1 cup poha",
          "½ cup roasted chana dal (dalia)",
          "½ cup freshly grated coconut",
          "¾ cup grated gud (jaggery)",
          "A pinch of elaichi powder",
          "2–3 tbsp milk (as needed for binding)",
        ],
      },
    ],
    status: "ingredients",
    published: "2026-11-19",
  },
  {
    slug: "hing-wale-moong",
    title: "Hing wale Moong",
    hindi: "हींग वाले मूंग",
    shortId: "PQ8i9aQeAks",
    meal: "dal",
    diet: ["no-onion-garlic"],
    note: "Saral, simple recipe, par tasty aur khushbudar. Kam masale aur sahi process, yahi kisi bhi recipe ka asli raaz hai. No onion, no garlic. Just freshly ground spices and beautiful homemade flavours.",
    serveWith: "Roti, paratha or rice",
    ingredients: [
      {
        items: [
          "1 cup whole green moong (sabut moong)",
          "¼ tsp hing (asafoetida)",
          "2 tbsp oil",
          "1 tsp saunf (fennel seeds)",
          "1 tsp dhaniya powder",
          "½ tsp jeera (cumin seeds)",
          "5–6 kali mirch (black peppercorns)",
          "1 inch ginger",
          "2 green chillies",
          "½ cup fresh coriander",
          "¼ tsp haldi",
          "½ tsp red chilli powder (adjust to taste)",
          "Salt to taste",
          "Water as required",
          "Few curry leaves (optional)",
        ],
      },
    ],
    steps: [
      { title: "Hing water", text: "Mix hing in a little lukewarm water and keep aside." },
      { title: "Dry masala", text: "Grind saunf, dhaniya powder, jeera and black pepper into a coarse powder." },
      { title: "Green paste", text: "Grind ginger, fresh coriander and green chillies together." },
      { title: "Bhuno masala", text: "Heat oil in a pan. Add the freshly ground dry masala and sauté on low heat. Add the ginger-coriander-chilli paste and bhuno until aromatic." },
      { text: "Add haldi and red chilli powder. Sauté briefly, then add a little water so the masalas don't burn." },
      { text: "Add boiled whole moong, salt and the prepared hing water. Mix everything well." },
      { text: "Cook until the masala thickens and the oil starts separating. If using raw soaked moong, make it in a pressure cooker and cook until the moong is tender." },
      { text: "For extra aroma, crush a few curry leaves and add them towards the end." },
    ],
    status: "full",
    published: "2026-11-17",
  },
  {
    slug: "padwal-ke-pakode",
    title: "Padwal ke Pakode",
    hindi: "पडवल के पकोड़े",
    shortId: "8hfiDWu0Jvs",
    meal: "snacks",
    diet: [],
    note: "Iss sabji ko ghar ke har member ko khilane ka isse awesome tarika kya ho sakta hai? Padwal, chichinda, ya kaho snake gourd. Abhi nahi samjha to Google karna, hahaha. Koi taam-jhaam nahi, recipe simple hai, video mein sab bataya hai.",
    status: "video",
    published: "2026-11-15",
  },
  {
    slug: "aloo-rassa",
    title: "Aloo Rassa",
    hindi: "आलू रस्सा",
    shortId: "E3Oz_ZmOTFE",
    meal: "sabzi",
    diet: [],
    note: "Ye wale aloo yaani treat hai. Behad simple recipe, wholesome food. Kya bataun, kya hi lajawab taste hai iska, ungliyan chaat te reh jaoge, kasam se.",
    tips: [
      "Aloo gravy mein jaane ke baad zyada chalana nahi hai. Bas halka-phulka garam karke band kar dena, nahi to gravy mein hi melt ho jayenge.",
      "Khane ka paan aap kam-zyada kar sakte ho. Nahi daaloge to bhi theek hai.",
    ],
    status: "video",
    published: "2026-11-13",
  },
  {
    slug: "veg-kabab-pav",
    title: "Veg Kabab Pav",
    hindi: "वेज कबाब पाव",
    shortId: "PIT2EUUTWwE",
    meal: "pav",
    diet: [],
    note: "Kachcha papita aur gehun ka atta, bas. Iska replacement, uska replacement mat poochhna, hahaha. Garma garam banake khao aur khilao. Diwali party ka highlight ho sakta hai.",
    ingredients: [
      { group: "Roasted kebab masala", items: ["1 tsp sabut dhaniya", "½ tsp kali mirch", "½ tsp ajwain", "1 tsp jeera", "1 tsp saunf"] },
      {
        group: "Kachcha papita kebab",
        items: [
          "2 cups kachcha papita, grated",
          "1 medium pyaaz, grated",
          "2 green chillies, finely chopped",
          "½ tsp lal mirch powder",
          "½ tsp kala namak",
          "Namak swad anusaar",
          "1 tbsp nimbu ka ras",
          "2 tbsp fresh dhaniya, chopped",
          "1 tbsp pudina, chopped",
          "1 tsp ginger-garlic paste",
          "3–4 tbsp gehun ka atta (for binding, as needed)",
          "Prepared roasted masala",
          "Oil for shallow frying",
        ],
      },
      { group: "For serving", items: ["Fresh pav", "Pudine ki hari chutney", "Extra pyaaz aur nimbu (optional)"] },
    ],
    steps: [
      { title: "Masala banao", text: "Dry roast sabut dhaniya, kali mirch, ajwain, jeera and saunf. Let them cool and grind to a coarse powder." },
      { title: "Papita prepare karo", text: "Grate the kachcha papita and squeeze it well so the extra moisture comes out." },
      { title: "Kebab mixture", text: "Mix the grated papita with pyaaz, hari mirch, lal mirch, kala namak, namak, nimbu ka ras, dhaniya, pudina, ginger-garlic paste and the roasted masala." },
      { title: "Binding", text: "Now add only gehun ka atta, just enough for the mixture to bind. No besan, no maida!" },
      { title: "Kebab fry karo", text: "Shape small kebabs and shallow fry on medium flame until golden and crispy on both sides." },
      { title: "Kebab pav", text: "Spread pudine ki chutney inside the pav, fill it with hot kebabs and serve." },
    ],
    status: "full",
    published: "2026-11-11",
  },
  {
    slug: "bhapa-begun",
    title: "Bhapa Begun",
    hindi: "भापा बेगुन",
    shortId: "9Ql6sXrZHgY",
    meal: "sabzi",
    region: "West Bengal",
    diet: ["no-onion-garlic"],
    note: "Na lasan, na onion. Hamare Bengal ki saugaat, baingan ka sabse khoobsurat avatar hai ye. Iski khushboo, roop-rang, ekdum gazab. Simple aur behad gazab ki recipe.",
    status: "video",
    published: "2026-11-09",
  },
  {
    slug: "pudine-ki-chutney",
    title: "Pudine ki Chutney",
    hindi: "पुदीने की चटनी",
    shortId: "fbQ_b8XuXGM",
    meal: "chutney",
    diet: [],
    note: "Bana lo pehle, phir baat karte hain. Ok?",
    status: "video",
    published: "2026-11-07",
  },
  {
    slug: "vakili",
    title: "Vakili",
    hindi: "वकीली",
    shortId: "x2Pq52v7SFI",
    meal: "snacks",
    diet: [],
    note: "Gazab ki recipe hai. Besan humne saare masalon ke saath pehle se hi cook kiya hai, phir dhaal kar steam bhi kiya hai. Ab dobara cook karne ki zaroorat nahi.",
    tips: ["Dry coconut se taste aur badhega."],
    status: "video",
    published: "2026-11-05",
  },
  {
    slug: "chana-chatpata",
    title: "Chana Chatpata",
    hindi: "चना चटपटा",
    shortId: "ZHPfhXfTAbA",
    meal: "sabzi",
    diet: [],
    note: "Sirf 2 masale wale chane. Rakhte hain simple. Ghee se saare fayde, aur namak-mirch se utna taste jitna zaroori hai.",
    serveWith: "Paratha, or dal chawal",
    status: "video",
    published: "2026-11-03",
  },
  {
    slug: "sunnyy-wali-gobhi",
    title: "Sunnyy wali Gobhi",
    hindi: "सनी वाली गोभी",
    shortId: "mjI4O2iPt-M",
    meal: "sabzi",
    diet: [],
    note: "Tiffin ke liye best. Simple, veg, unique aur dehati.",
    tips: [
      "Cooker mein kitni seeti leni hai, ye aap decide karo: aapko gobhi kitni soft chahiye.",
      "Paani kam se kam rakhna hai. Gravy nahi banani hai.",
    ],
    status: "video",
    published: "2026-10-10",
  },
  {
    slug: "anardana-chutney",
    title: "Anardana Chutney",
    hindi: "अनारदाना चटनी",
    shortId: "SEKMKmnn2sc",
    meal: "chutney",
    diet: [],
    note: "No cooking recipe. Tangy, fresh, spicy and super easy! Kisi bhi khane ko mildly khatta banana ho to anardana pakka use karna.",
    tips: ["Sookha khana banana ho aur chaat masala wala flavour na chahiye, tab bhi anardana se flavour badhao."],
    ingredients: [
      {
        items: [
          "Anardana: 2 tbsp, washed well",
          "Ginger: ½ inch",
          "Garlic: 2–3 cloves",
          "Green chillies: 2–3, depending on your spice level",
          "Fresh coriander: 1 cup",
          "Mint leaves: ½ cup",
          "Onion: 1 small",
          "Tomato: 1 small",
          "Salt to taste",
        ],
      },
    ],
    steps: [
      { text: "Wash the anardana thoroughly." },
      { text: "Add everything to a grinder and blend into a chutney. Add a little water only if needed." },
    ],
    status: "full",
    published: "2026-10-09",
  },
  {
    slug: "papad-ki-sabji",
    title: "Papad ki Sabji",
    hindi: "पापड़ की सब्ज़ी",
    shortId: "mkTRQ-MWC7I",
    meal: "sabzi",
    region: "Sindh",
    diet: [],
    note: "Sindhi Papad ki Sabji: a quick, tangy and spicy curry made with urad dal papads in a yogurt or tomato gravy. Papad ki sabji itni tasty kyun banti hai, video mein bataya hai. Jab kuch na soojhe, turant isse bana dena.",
    status: "video",
    published: "2026-10-08",
  },
];

export function getRecipe(slug: string) {
  return RECIPES.find((r) => r.slug === slug);
}

export function mealOf(id: Meal) {
  return MEALS.find((m) => m.id === id)!;
}

export function relatedRecipes(r: Recipe, n = 4) {
  const same = RECIPES.filter((x) => x.slug !== r.slug && x.meal === r.meal);
  const rest = RECIPES.filter((x) => x.slug !== r.slug && x.meal !== r.meal);
  return [...same, ...rest].slice(0, n);
}

// Regions that are not offered in the recipe browser's Region filter (the recipe still shows its region on its page).
const HIDDEN_FROM_FILTER = new Set(["Sindh"]);
export const REGIONS = Array.from(new Set(RECIPES.map((r) => r.region).filter((x): x is string => Boolean(x) && !HIDDEN_FROM_FILTER.has(x!)))).sort();
