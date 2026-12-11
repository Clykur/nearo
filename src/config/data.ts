export type ConditionGrade =
  | "Brand New"
  | "New With Tags"
  | "Like New"
  | "Good"
  | "Fair";

export interface SampleListing {
  id: string;
  title: string;
  category: string;
  variant: string;
  condition: ConditionGrade;
  priceInr: number;
  mrpInr: number;
  distanceKm: number;
  neighbourhood: string;
  meetupSpot: string;
  sellerName: string;
  sellerRating: string;
  handoversCount: number;
  iconType:
    | "sneakers"
    | "phone"
    | "kettle"
    | "keyboard"
    | "jacket"
    | "racquet"
    | "watch"
    | "books"
    | "kids";
}

export const VALUE_PROPOSITIONS = [
  {
    role: "Sellers",
    title: "Recover money from unwanted purchases",
    detail:
      "Turn impulse buys, wrong sizes, and unused gifts into cash without courier scheduling or fee deductions.",
  },
  {
    role: "Buyers",
    title: "Find products at lower prices nearby",
    detail:
      "Pick up nearly new items minutes away at transparent local prices, and inspect quality before paying.",
  },
  {
    role: "Both",
    title: "Save time with local handovers",
    detail:
      "Skip seven-day return loops and shipping delays. Meet at a neighbourhood café or metro gate the same evening.",
  },
  {
    role: "Community",
    title: "Give unused products a second owner",
    detail:
      "Keep wearable, functional goods circulating inside your own neighbourhood instead of sitting idle in cupboards.",
  },
] as const;

export const SAMPLE_LISTINGS: SampleListing[] = [
  {
    id: "lst-sneakers",
    title: "White Court Sneakers",
    category: "Footwear",
    variant: "UK 8 · Unworn box",
    condition: "New With Tags",
    priceInr: 3500,
    mrpInr: 6495,
    distanceKm: 1.2,
    neighbourhood: "Indiranagar 12th Main",
    meetupSpot: "Third Wave Coffee, 100ft Rd",
    sellerName: "Rohan M.",
    sellerRating: "4.9",
    handoversCount: 6,
    iconType: "sneakers",
  },
  {
    id: "lst-keyboard",
    title: "Keychron K2 Mechanical Keyboard",
    category: "Electronics",
    variant: "Brown Switches · Mac/Win",
    condition: "Like New",
    priceInr: 4800,
    mrpInr: 8499,
    distanceKm: 1.6,
    neighbourhood: "Domlur 2nd Stage",
    meetupSpot: "Indiranagar Metro Gate B",
    sellerName: "Ananya K.",
    sellerRating: "5.0",
    handoversCount: 4,
    iconType: "keyboard",
  },
  {
    id: "lst-watch",
    title: "Minimalist Watch & 14\" Sleeve",
    category: "Accessories",
    variant: "40 mm · Unopened gift",
    condition: "New With Tags",
    priceInr: 1950,
    mrpInr: 3990,
    distanceKm: 1.8,
    neighbourhood: "Indiranagar 100ft Rd",
    meetupSpot: "Indiranagar Metro Gate A",
    sellerName: "Neha G.",
    sellerRating: "4.9",
    handoversCount: 3,
    iconType: "watch",
  },
  {
    id: "lst-kettle",
    title: "Fellow Gooseneck Pour Kettle",
    category: "Home & Living",
    variant: "Matte Black · 900 ml",
    condition: "Brand New",
    priceInr: 3900,
    mrpInr: 5999,
    distanceKm: 2.3,
    neighbourhood: "Ulsoor Lake East",
    meetupSpot: "Halasuru Metro Entrance",
    sellerName: "Vikram S.",
    sellerRating: "4.8",
    handoversCount: 3,
    iconType: "kettle",
  },
  {
    id: "lst-books",
    title: "Engineering Math & Casio Kit",
    category: "Books & Education",
    variant: "Semester bundle · Clean pages",
    condition: "Like New",
    priceInr: 650,
    mrpInr: 1700,
    distanceKm: 2.7,
    neighbourhood: "Domlur Layout",
    meetupSpot: "Domlur BDA Complex",
    sellerName: "Aarav R.",
    sellerRating: "4.8",
    handoversCount: 5,
    iconType: "books",
  },
  {
    id: "lst-jacket",
    title: "Uniqlo Packable Rain Shell",
    category: "Fashion & Clothing",
    variant: "Size M · Olive",
    condition: "New With Tags",
    priceInr: 2200,
    mrpInr: 3990,
    distanceKm: 3.1,
    neighbourhood: "Koramangala 4th Block",
    meetupSpot: "Sony World Signal Café",
    sellerName: "Meera R.",
    sellerRating: "4.9",
    handoversCount: 5,
    iconType: "jacket",
  },
  {
    id: "lst-kids",
    title: "Wooden Blocks & Ring Stacker",
    category: "Kids & Baby",
    variant: "Montessori set · Sanitized",
    condition: "Good",
    priceInr: 2800,
    mrpInr: 5500,
    distanceKm: 3.5,
    neighbourhood: "Koramangala 4th Block",
    meetupSpot: "Koramangala 4th Block Park",
    sellerName: "Priya S.",
    sellerRating: "5.0",
    handoversCount: 4,
    iconType: "kids",
  },
  {
    id: "lst-racquet",
    title: "Yonex Astrox Badminton Racquet",
    category: "Sports & Fitness",
    variant: "4U G5 · Factory Strung",
    condition: "Good",
    priceInr: 2600,
    mrpInr: 4890,
    distanceKm: 3.9,
    neighbourhood: "Ejipura Cross",
    meetupSpot: "Koramangala Indoor Stadium",
    sellerName: "Siddharth N.",
    sellerRating: "4.7",
    handoversCount: 2,
    iconType: "racquet",
  },
];

export const CONDITION_GRADES: {
  grade: ConditionGrade;
  summary: string;
}[] = [
  { grade: "Brand New", summary: "Sealed box or untouched original packaging" },
  { grade: "New With Tags", summary: "Unboxed or tried once with tags intact" },
  { grade: "Like New", summary: "Used lightly once or twice, zero visible wear" },
  { grade: "Good", summary: "Gentle signs of normal use, fully functional" },
  { grade: "Fair", summary: "Honest cosmetic wear, priced accordingly" },
];

export const HOW_IT_WORKS = {
  sell: [
    { step: "Verify with mobile OTP", detail: "Quick phone verification keeps every account accountable." },
    { step: "Snap clear photos", detail: "Natural light shots of the real item and any tags or box." },
    { step: "Pick category, brand, size & condition", detail: "Structured fields power exact Smart Match results." },
    { step: "Set your price", detail: "Keep the full local handover value with zero pilot fees." },
    { step: "Set approximate pickup zone", detail: "Only your ~500 m neighbourhood zone is shown, never your flat or street." },
    { step: "Publish to nearby neighbours", detail: "Your listing surfaces to buyers within 5 km." },
    { step: "Receive offers & Need It matches", detail: "Get notified when an exact buyer is already looking nearby." },
    { step: "Confirm pickup spot & time", detail: "Choose a busy public café, park gate, or metro station." },
    { step: "Hand over & confirm", detail: "Buyer inspects in person, pays directly, and confirms handover." },
  ],
  buy: [
    { step: "See the nearby feed", detail: "Browse verified items sorted by real distance from your neighbourhood." },
    { step: "Filter by price, distance, condition & size", detail: "Hard variant filters remove mismatched sizes before you scroll." },
    { step: "View item & seller profile", detail: "Inspect declared condition grade, seller rating, and handover count." },
    { step: "Chat or send an offer", detail: "Message directly or post a Need It request if nothing matches yet." },
    { step: "Reserve with a time lock", detail: "Place a temporary hold so the item cannot be sold to someone else mid-trip." },
    { step: "Meet at a public spot & inspect", detail: "Check fit, condition, and serials face to face before paying." },
    { step: "Complete handover", detail: "Pay directly via UPI or cash and confirm receipt in the app." },
    { step: "Rate your neighbour", detail: "Mutual ratings build trusted neighbourhood reputation over time." },
  ],
} as const;

export const TRUST_SAFEGUARDS = [
  {
    title: "Mobile OTP verified accounts",
    detail: "Every buyer and seller will verify an Indian mobile number before posting or messaging.",
  },
  {
    title: "Approximate location only",
    detail: "Listings display approximate distance (e.g. 1.2 km) within a ~500 m zone, never your exact home or flat number.",
  },
  {
    title: "Safe public meeting points",
    detail: "Built-in suggestions for well-lit metro gates, neighbourhood cafés, and apartment visitor lobbies.",
  },
  {
    title: "No double-selling",
    detail: "Time-limited reservations lock an item to one buyer while they are on their way to inspect it.",
  },
  {
    title: "Mandatory condition declarations",
    detail: "Every listing uses our 5-grade condition scale so expectations match reality at pickup.",
  },
  {
    title: "Ratings, reviews, report & block",
    detail: "Completed handovers unlock mutual reviews, with quick blocking and moderation review.",
  },
  {
    title: "Direct payment at launch",
    detail: "Inspect the item in person and pay directly via UPI or cash at launch; platform payments follow later.",
  },
] as const;

export const PROHIBITED_ITEMS = [
  "Weapons & ammunition",
  "Illegal drugs & narcotics",
  "Alcohol & tobacco",
  "Counterfeit or replica goods",
  "Stolen property",
  "Prescription medicine",
] as const;

export const COMPARISON_ROWS = [
  {
    feature: "Condition grading",
    classifieds: "Varies or omitted in free text",
    nearo: "Structured 5-grade declaration on every listing",
  },
  {
    feature: "Product & variant matching",
    classifieds: "Limited keyword search; wrong sizes mix in",
    nearo: "Core hard filters on category, model, size, price & distance",
  },
  {
    feature: "Buyer demand requests",
    classifieds: "Varies; buried inside noisy public feeds",
    nearo: "Core Need It board where buyers specify budget & condition",
  },
  {
    feature: "Matching alerts",
    classifieds: "Varies; broad keyword spam notifications",
    nearo: "Core alerts triggered only on true variant + 5 km matches",
  },
  {
    feature: "Pickup coordination",
    classifieds: "Informal chat back and forth with no-shows",
    nearo: "Structured workflow with public spot, time lock & reserve expiry",
  },
  {
    feature: "Transaction tracking",
    classifieds: "Varies; zero handover accountability",
    nearo: "Inspection confirmation & mutual rating record",
  },
] as const;

export const ROADMAP_STAGES = [
  {
    stage: "Stage 1",
    title: "Hyperlocal resale",
    status: "Pilot launch",
    description:
      "Local 5 km discovery, structured Smart Match, Need It demand board, and safe public handovers.",
  },
  {
    stage: "Stage 2",
    title: "Intelligent recommerce",
    status: "Next",
    description:
      "Camera-assisted product identification, automatic variant tagging, and local fair price suggestions from recent neighbourhood handovers.",
  },
  {
    stage: "Stage 3",
    title: "Community commerce",
    status: "Planned",
    description:
      "Dedicated verified circles for gated apartment complexes, college campuses, tech park companies, and trusted local neighbourhood merchants.",
  },
  {
    stage: "Stage 4",
    title: "Recommerce infrastructure",
    status: "Future",
    description:
      "Retail and D2C brand partnerships that route local returns directly to nearby buyers instead of shipping boxes back to central warehouses.",
  },
] as const;

export const BENGALURU_NEIGHBOURHOODS = [
  { name: "Indiranagar", wave: "Wave 1", focus: "100ft Rd, 12th Main & HAL 2nd Stage" },
  { name: "Koramangala", wave: "Wave 1", focus: "Blocks 1–8 & Sony World corridor" },
  { name: "HSR Layout", wave: "Wave 1", focus: "Sectors 1–4 & BDA Complex" },
  { name: "Jayanagar", wave: "Wave 2", focus: "Blocks 3–4 & residential avenues" },
  { name: "Malleswaram", wave: "Wave 2", focus: "8th Cross & campus neighbourhoods" },
  { name: "Whitefield", wave: "Wave 2", focus: "Gated communities & ITPL belt" },
] as const;

export const FAQS = [
  {
    question: "Is it free to list and buy on Nearo?",
    answer:
      "Yes. Listings are planned to be completely free at launch with zero platform commission during our early Bengaluru pilot.",
  },
  {
    question: "How do payments work?",
    answer:
      "At launch, buyers inspect the item in person at the agreed public meeting point and pay the seller directly via UPI or cash. Platform-facilitated payments will arrive in a later phase.",
  },
  {
    question: "Is my home address shown to strangers?",
    answer:
      "Never. Sellers share an approximate ~500 m neighbourhood zone, and listings display only approximate distance (such as 1.2 km away). You choose a safe public spot—such as a metro entrance, café, or apartment visitor lobby—for the handover.",
  },
  {
    question: "How does Nearo ensure item quality and exact matching?",
    answer:
      "Every listing requires one of five structured condition grades (Brand New, New With Tags, Like New, Good, or Fair), and Smart Match applies hard filters on category, model, size, budget, and 5 km radius so wrong sizes never mix into your feed.",
  },
  {
    question: "What can't I sell?",
    answer:
      "Weapons, drugs, alcohol and tobacco, counterfeit or replica items, stolen goods, and prescription medicine are strictly prohibited. Every listing is also subject to report and moderation review.",
  },
  {
    question: "Which city are you launching in and why join the waitlist?",
    answer:
      "We are launching first in Bengaluru—starting with Wave 1 in Indiranagar, Koramangala, and HSR Layout, followed by Wave 2 in Jayanagar, Malleswaram, and Whitefield. Waitlist registrations help us prioritize which 5 km neighbourhood clusters open first and grant early access with zero pilot fees.",
  },
] as const;
