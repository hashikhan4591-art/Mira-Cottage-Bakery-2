import { IMG } from "@/assets/images";

/* ============================================================
   EDITABLE CONTENT — everything Mira would want to change
   lives in this file. Replace every [bracketed] placeholder
   with real details; no other file needs editing for content.
   ============================================================ */

export const SITE = {
  name: "Mira's Cottage Bakery",
  shortName: "Mira's",
  city: "San Marcos, Texas",
  tagline:
    "Small-batch breads, pastries and celebration cakes — baked by hand in a cottage kitchen in San Marcos, TX.",
  phone: "[phone number]",
  email: "[email address]",
  address: "[Street address], San Marcos, TX [ZIP]",
  hours: "[e.g. Tue–Sat · 7:00 AM – 3:00 PM]",
  founded: "[year]",
  instagramHandle: "[instagram-handle]",
  instagramUrl: "[https://instagram.com/your-handle]",
  facebookUrl: "[https://facebook.com/your-page]",
  storySnippet:
    "[One or two sentences about the bakery — how it started, what it believes, who it serves.]",
  storyLong: [
    "[Paragraph 1 — how Mira's Cottage Bakery began. How did it start? Edit me.]",
    "[Paragraph 2 — what a bake day looks like here: the early start, the dough, the regulars at the counter.]",
    "[Paragraph 3 — what this bakery means to you and to San Marcos.]",
  ],
  pullQuote: "[A short quote from Mira about why she bakes — e.g. “…”]",

  /* ── ORDERING INTEGRATION (Toast Systems) ────────────────
     When the bakery's Toast online-ordering store is live, set
     `connected: true` and paste the public Toast ordering URL.
     Order buttons (Menu page, noted in code) can then link out
     to Toast checkout / cart instead of the inquiry form.     */
  ordering: {
    provider: "Toast",
    connected: false,
    toastUrl: "[Toast online ordering URL]",
  },
} as const;

/* ── Menu ─────────────────────────────────────────────────── */

export type CategoryId = "breads" | "pastries" | "cakes" | "sweet";

export interface Product {
  id: string;
  name: string; // editable product name
  desc: string; // editable description
  price: string; // pricing placeholder, e.g. "[price]"
  img: string;
  category: CategoryId;
  seasonal?: boolean; // appears under the "Seasonal" filter + gets a badge
  tag?: string; // small badge, e.g. "Baked daily", "Custom order"
  featured?: boolean; // shown in the homepage "Featured" section
}

export const CATEGORIES: { id: CategoryId | "all" | "seasonal"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "breads", label: "Breads" },
  { id: "pastries", label: "Pastries" },
  { id: "cakes", label: "Cakes & Desserts" },
  { id: "sweet", label: "Cookies & Sweet" },
  { id: "seasonal", label: "Seasonal" },
];

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  breads: "Breads",
  pastries: "Pastries",
  cakes: "Cakes & Desserts",
  sweet: "Cookies & Sweet",
};

/* Add / remove / edit items here — the Menu page and Seasonal
   rail update automatically. Mark seasonal items with `seasonal: true`. */
export const MENU: Product[] = [
  {
    id: "country-loaf",
    name: "Rustic Country Loaf",
    desc: "A crackly-crusted loaf with a soft, open crumb — the everyday bread of the bakery, baked fresh each morning.",
    price: "[price]",
    img: IMG.breadLoaf,
    category: "breads",
    tag: "Baked daily",
    featured: true,
  },
  {
    id: "bread-basket",
    name: "Bakery Bread Basket",
    desc: "A rotating selection of the day's loaves and rolls, packed warm for the table.",
    price: "[price]",
    img: IMG.breadBasket,
    category: "breads",
  },
  {
    id: "pumpkin-loaf",
    name: "Spiced Pumpkin Loaf",
    desc: "Warm autumn spices in a tender, moist loaf — a seasonal favorite while it lasts.",
    price: "[price]",
    img: IMG.pumpkinBread,
    category: "breads",
    seasonal: true,
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    desc: "Laminated by hand and baked until golden, crisp and impossibly flaky.",
    price: "[price]",
    img: IMG.croissant,
    category: "pastries",
    tag: "Baked daily",
    featured: true,
  },
  {
    id: "cinnamon-bun",
    name: "Cinnamon Morning Bun",
    desc: "Rolled with butter and cinnamon, finished with a soft vanilla glaze.",
    price: "[price]",
    img: IMG.cinnamon,
    category: "pastries",
    seasonal: true,
  },
  {
    id: "layer-cake",
    name: "Celebration Layer Cake",
    desc: "Layered sponge and silky filling, finished by hand. Serves [servings]. Flavors: [list].",
    price: "from [price]",
    img: IMG.cakeChocolate,
    category: "cakes",
    tag: "Custom options",
    featured: true,
  },
  {
    id: "berry-cake",
    name: "Berry Shortcake",
    desc: "Seasonal berries folded through vanilla cream and tender cake.",
    price: "[price]",
    img: IMG.cakeBerry,
    category: "cakes",
  },
  {
    id: "cake-slice",
    name: "Cake by the Slice",
    desc: "A generous slice of whatever came out of the oven today.",
    price: "[price]",
    img: IMG.cakeSlice,
    category: "cakes",
  },
  {
    id: "fruit-tart",
    name: "Seasonal Fruit Tart",
    desc: "Crisp pastry, vanilla custard and the best fruit of the season.",
    price: "[price]",
    img: IMG.tart,
    category: "cakes",
    seasonal: true,
  },
  {
    id: "apple-pie",
    name: "Homestyle Apple Pie",
    desc: "Lattice crust and spiced apples, baked until golden. Whole pie or by the slice.",
    price: "[price]",
    img: IMG.applePie,
    category: "cakes",
    seasonal: true,
  },
  {
    id: "wedding-cake",
    name: "Wedding & Event Cake",
    desc: "Custom tiers, flavors and design for your celebration. Start with a quick inquiry.",
    price: "from [price]",
    img: IMG.weddingCake,
    category: "cakes",
    tag: "Custom order",
  },
  {
    id: "choc-cookies",
    name: "Chocolate Chip Cookies",
    desc: "Crisp edges, soft centers, plenty of chocolate. By the dozen or half-dozen.",
    price: "[price]",
    img: IMG.cookies,
    category: "sweet",
  },
  {
    id: "cookie-box",
    name: "Cookie Gift Box",
    desc: "A ribbon-tied box of favorites — ready for gifting.",
    price: "[price]",
    img: IMG.cookiesMilk,
    category: "sweet",
  },
  {
    id: "macarons",
    name: "French Macarons",
    desc: "Crisp shells, soft centers, rotating flavors every week.",
    price: "[price] each",
    img: IMG.macarons,
    category: "sweet",
  },
];

export const FEATURED = MENU.filter((p) => p.featured);
export const SEASONAL = MENU.filter((p) => p.seasonal);

/* ── Values ("why customers choose us") ───────────────────── */

export const VALUES = [
  {
    icon: "wheat",
    title: "Simple, honest ingredients",
    text: "[Flour, butter, eggs, fruit — list what matters to you. Edit me.]",
  },
  {
    icon: "clock",
    title: "Slow, patient baking",
    text: "[e.g. long fermentation, small batches, nothing rushed. Edit me.]",
  },
  {
    icon: "heart",
    title: "Made by hand, by Mira",
    text: "Every loaf shaped and every cake finished by hand — [add your touch].",
  },
  {
    icon: "leaf",
    title: "Baked to be shared",
    text: "Food tastes better around a table. [Edit me.]",
  },
] as const;

/* ── Testimonials — PLACEHOLDERS, never fabricated reviews ── */

export const TESTIMONIALS = [
  {
    quote: "[Customer quote — replace with a real review once you have one.]",
    name: "[Customer name]",
    detail: "[e.g. Birthday cake customer, San Marcos]",
  },
  {
    quote: "[Customer quote — replace with a real review.]",
    name: "[Customer name]",
    detail: "[e.g. Weekly bread regular]",
  },
  {
    quote: "[Customer quote — replace with a real review.]",
    name: "[Customer name]",
    detail: "[e.g. Wedding cake client]",
  },
];

/* ── Instagram-style gallery ──────────────────────────────── */

export const GALLERY = [
  { img: IMG.coffee, alt: "Cappuccino and a slice of cake on a marble café table" },
  { img: IMG.coffeeTray, alt: "Latte and croissants on a wooden tray, top view" },
  { img: IMG.macarons, alt: "Rows of colorful French macarons on a tray" },
  { img: IMG.cookiesMilk, alt: "Chocolate chip cookies beside a glass of milk" },
  { img: IMG.tartShelf, alt: "Berry tarts on the bakery shelf" },
  { img: IMG.display, alt: "The pastry display case at the bakery" },
];
