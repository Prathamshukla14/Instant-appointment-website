import {
  MousePointerClick, Search, LayoutTemplate, Zap, Repeat, PhoneCall,
  ShieldCheck, Wallet, MapPin,
} from "lucide-react";

/* Icons are referenced by key so this file stays serializable-friendly. */
export const SERVICES = [
  { icon: MousePointerClick, title: "Meta Ads", body: "Direct response campaigns on Facebook and Instagram built around real remodeling intent: kitchen, bath, whole home. Creative, targeting, and offers tested every week." },
  { icon: Search, title: "Google Search Ads", body: "Bottom of funnel capture for homeowners actively searching to remodel, paired with Meta so you cover both ways homeowners buy." },
  { icon: LayoutTemplate, title: "Landing Pages & Site", body: "Fast, conversion built pages made for remodelers. Hosted, maintained, and tuned so clicks become booked consultations." },
  { icon: Zap, title: "Speed to Lead Automation", body: "Automated text and booking flows that reach every lead within minutes. Speed is the single biggest factor in whether a lead ever shows." },
  { icon: PhoneCall, title: "Live Appointment Setting", body: "A trained human team qualifies every homeowner on budget, timeline, and project scope, then books them directly onto your calendar. No raw leads dumped on you." },
  { icon: Repeat, title: "Multi Channel Retargeting", body: "Retargeting across Meta, Google, and YouTube so homeowners who did not book the first time keep seeing your brand until they do." },
];

export const PILLARS = [
  { icon: Wallet, title: "We Cover the Ad Spend", lead: "Not just \u201Cwe run the ads.\u201D", body: "Most agencies say they handle the ads, then hand you the daily ad bill whether a homeowner shows or not. We cover the ad spend and the creative. If campaigns do not produce appointments, we lose money, not you." },
  { icon: ShieldCheck, title: "Pay Per Shown Appointment", lead: "Easy to claim. Harder to honor.", body: "We define exactly what counts as a qualified, shown remodeling consultation before we start. You pay only when a homeowner actually shows. Never for no shows, reschedules, or leads that go nowhere." },
  { icon: MapPin, title: "Exclusive Territory", lead: "Nothing generic to share.", body: "Shared lead platforms sell the same lead to several contractors racing to answer first. We run a custom campaign under your brand in your market, and we will not run a competing account next door." },
];

export const STEPS = [
  { n: "01", t: "Growth call and market check", b: "We confirm your territory is open, agree in writing on what a qualified appointment means for your business, and size the volume you can handle." },
  { n: "02", t: "We launch under your brand", b: "Ads on Meta and Google, landing pages, and tracking, all built and funded by us. You never touch an ad account or an ad bill." },
  { n: "03", t: "Every lead is contacted in minutes", b: "Automated speed to lead texts open the conversation, and our live appointment setting team qualifies each homeowner on budget, timeline, and project scope." },
  { n: "04", t: "Appointments land on your calendar", b: "Confirmed estimate visits arrive by text and email with the homeowner's name, project type, and verified details. Reminders and confirmations run automatically." },
  { n: "05", t: "You pay per shown appointment", b: "No shows, reschedules, and dead leads cost you nothing. You pay a flat fee only when a qualified homeowner actually shows for the visit." },
];

export const FAQ = [
  { q: "Do you guarantee leads?", a: "We guarantee something stronger: you pay only when a qualified homeowner shows up for a booked remodeling consultation. Lead counts are noise. Shown appointments put projects on the board, and the risk sits with us, not you." },
  { q: "Do I pay for the ad spend?", a: "No. We cover the ad spend and the creative. You pay only when a qualified homeowner actually shows. Most agencies, including ones claiming pay per anything, still hand you the ad bill. We do not." },
  { q: "What does this cost?", a: "You pay a flat fee per shown appointment. No per lead games, no spend markup. The right number for your market depends on territory, project size, and volume, which is exactly what we size together on the call." },
  { q: "How is this different from Angi, Houzz, or Thumbtack?", a: "Shared lead platforms sell the same lead to several contractors, so you are racing to answer and half are not qualified. We run exclusive campaigns in your territory from our own ad account, qualify the homeowner, and book them onto your calendar. No sharing, no racing." },
  { q: "What kinds of remodelers do you work with?", a: "Kitchen and bath, whole home, additions, basements, roofing, and general contractors ready to scale. We stay narrow on purpose. One focus and one deliverable, so the playbook compounds instead of spreading thin." },
  { q: "How fast do you contact leads?", a: "Under five minutes on the large majority of leads, with coverage into the evening in the homeowner's local time. Speed to lead is the biggest factor in whether a lead becomes a shown appointment, so we treat it as core." },
  { q: "What's the commitment?", a: "No long term contract. Results handle retention. If we are not booking qualified homeowners onto your calendar, you should not be paying us." },
  { q: "How quickly can we launch?", a: "After you decide to move forward, we book onboarding within a few business days, and most clients are live shortly after. Because we run from our own ad account, there is no waiting on access handoffs." },
];

/* ---- Results page: video carousel + reviews ---- */
export const VIDEOS = [
  { name: "Brady Schwartz", company: "Paradise Homes Inc.", tag: "Kitchen & Bath Remodeler", result: "~$300K in pipeline; 3-5 jobs closed in first 2 months", featured: true, embed: "https://drive.google.com/file/d/1ZMHXVTPlziPaoFkxmrLrvic0J5GGbKyv/preview", src: null, poster: "/thumbs/brady.webp" },
  { name: "Josh Rogers", company: "Star Renovations", tag: "Whole Home Remodeler", result: "Closed a $28K kitchen; dropped paid ads after $5K wasted over 2 yrs", featured: true, embed: "https://drive.google.com/file/d/1e7Rn2C3cf428oHGvNimF9dkn04KIP4aH/preview", src: null, poster: "/thumbs/joshua.webp" },
  { name: "Ken Biggs", company: "Sunnyside Property Services", tag: "General Contractor", result: "Closed 14 of 18 leads in his first week", featured: true, embed: "https://drive.google.com/file/d/14FWR6127yegJsQFOOpbLXBaX1uFUhEZD/preview", src: null, poster: "/thumbs/ken.webp" },
  { name: "Shane Hulbert", company: "A Southern Style Tree Service LLC", tag: "General Contractor", result: "$8,000 profit in his first week; booked out 2 weeks", featured: true, embed: "https://drive.google.com/file/d/1zdq26_OH7a1bVNzHqD5RX60yUIWs6YfH/preview", src: null, poster: "/thumbs/shane.webp" },
];
/* To add a company logo in the avatar circle, set logo to a path like "/logos/paradise-homes.png" (upload the file to /public/logos/ first). */
export const REVIEWS = [
  { quote: "Smooth interaction, really impressive customer service, quick responses, strong leads that actually lead to meetings with customers. They delivered on their promise.", name: "Brady Schwartz", company: "Paradise Homes Inc.", tag: "Kitchen & Bath", logo: "/logo/paradise.png" },
  { quote: "The team does excellent work, and the leads they provide are very solid. They find homeowners that are ready to buy, and are very thorough in targeting the customers we are searching for.. Great to work with!", name: "Eric Barnes", company: "Regal Bath and Remodeling", tag: "Bath and Remodeling", logo: "/logo/eric-logo.png" },
  { quote: "Top notch service. Scheduled appointments. They do follow-ups and resets. Can't beat it.", name: "Terrance Berdis", company: "Integrity Contracting Solutions", tag: "General Contractor", logo: "/logo/integrity.webp" },
  { quote: "We have been receiving leads and closing new jobs. Good opportunity to bring in new business.", name: "Josh Rogers", company: "Star Renovations", tag: "Whole Home", logo: "/logo/star-renovation.webp" },
  { quote: "Ben and his team have been a tremendous help in growing my client base. Ben in particular has been professional, attentive, and always available.", name: "Jeremiah Layne-Goodman", company: "Elite Arbor Group LLC", tag: "General Contractor", logo: "/logo/elite-arbor.png" },
];

/* ---- Blog posts and vertical pages live in their own files ---- */
import { BLOG_POSTS as RAW_POSTS } from "./blog-posts";
export { VERTICALS } from "./verticals";

const fmtDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
export const BLOG_POSTS = RAW_POSTS.map((p) => ({
  ...p,
  read: "6 min read",
  dateLabel: fmtDate(p.datePublished),
  modifiedLabel: fmtDate(p.dateModified),
}));

export const SITE = {
  name: "InstantAppointment AI",
  legalName: "InstantAppointment AI LLC",
  domain: "https://instantappointment-ai.com",
  email: "team@instantappointment-ai.com",
  // Single source of truth for the phone number (footer, legal pages, schema).
  phone: { display: "+1 (469) 451-4559", tel: "+14694514559", schema: "+1-469-451-4559" },
  address: { street: "117 S Lexington St Ste 100", city: "Harrisonville", region: "MO", regionName: "Missouri", zip: "64701", country: "US" },
  // Update linkedin here once the LinkedIn vanity URL is renamed (used in footer + schema sameAs).
  social: {
    linkedin: "https://www.linkedin.com/company/instantestimate-ai/",
    instagram: "https://www.instagram.com/instantappointment_ai/",
    trustpilot: "https://www.trustpilot.com/review/instantappointment-ai.com",
  },
  // Keep in sync with the live Trustpilot profile.
  trustpilot: { rating: 4.7, count: 25 },
  bookingUrl: "https://api.leadconnectorhq.com/widget/booking/wa1dsl7BTyanmXxlAmLS",
};

export const AUTHOR = {
  name: "Ben Adams",
  role: "Founder, InstantAppointment AI",
  slug: "ben-adams",
  photo: "/founder.webp",
  bio: "Ben Adams is the founder of InstantAppointment AI. He and his team run ad campaigns, speed to lead follow up, and live appointment setting for remodeling contractors, and get paid only when a qualified homeowner shows up for the estimate.",
};
