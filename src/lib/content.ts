// Typed access to the site content in src/content/*.json.
// All text is English; translations live in src/i18n (see README).
import featuresData from "@/content/features.json";
import solutionsData from "@/content/solutions.json";
import postsData from "@/content/posts.json";
import legalData from "@/content/legal.json";
import successData from "@/content/success.json";
import siteData from "@/content/site.json";

export const SITE = "https://www.travelsuiteerp.com";
export const WA = "https://wa.me/8801325277120";
export const EMAIL = "info@travelsuiteerp.com";
export const MAPS = "https://maps.app.goo.gl/ZTR4XMHzXAAXSPPy8";
export const TRUSTPILOT = "https://www.trustpilot.com/review/travelsuiteerp.com";

export type Faq = [question: string, answer: string];
export type Seo = { keywords: string; overview: string[]; faqs: Faq[] };

type Section<T> = { eyebrow: string; title: string; items: T[] };

/** Optional extra content that turns a feature into a full landing page (see "flights"). */
export type FeaturePage = {
  seoTitle?: string; metaDescription?: string; h1?: string; overviewTitle?: string;
  facts?: { value: string; label: string; logos?: string[] }[];
  sources?: Section<{ icon: string; title: string; text: string; tags: string[] }>;
  workflow?: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  capabilities?: string[];
  audiences?: Section<{ icon: string; title: string; items: string[] }>;
  markets?: Section<{ flag: string; title: string; text: string }>;
  compare?: { eyebrow: string; title: string; before: string; after: string; rows: [string, string, string][] };
};

export type Feature = {
  slug: string; group: string; icon: string; title: string; desc: string; intro: string;
  bullets: string[]; steps: string[]; benefits: string[]; seo: Seo; page?: FeaturePage;
};
export type Solution = {
  slug: string; icon: string; title: string; tagline: string; headline: string; intro: string; plan: string;
  modules: string[]; seo: Seo; overviewTitle: string;
  facts: { value: string; label: string }[];
  pairs: [string, string][];                                   // [problem today, how TravelSuite solves it]
  journey: { title: string; text: string; module: string }[];  // module = feature slug
  roles: { icon: string; role: string; text: string }[];
  story?: { slug: string; quote?: string; name?: string; role?: string; photo?: string }; // slug from success.json
  seoTitle?: string; metaDescription?: string;
};
export type ListItem = string | [string, string];   // [bold label, text]
export type Block =
  | ["h2" | "h3" | "p" | "quote" | "note", string]
  | ["lp", string, string]                            // paragraph with a bold lead-in
  | ["ul" | "ol", ListItem[]]
  | ["table", string[], string[][]]
  | ["read", string, string]                          // related guide: title, link
  | ["flow", string[], string]                        // workflow diagram: steps, caption
  | ["links" | "sources", [string, string][]]
  | ["figure", "invoice" | "plans" | "dashboard"]
  | ["image", string, string, string]               // in-article image: src, alt, caption
  | ["cta", string, string];                          // demo call to action: heading, text
export type Post = {
  slug: string; cat: string; icon: string; color: string; cover?: string; date: string; read: number;
  title: string; seoTitle?: string; metaDescription?: string; excerpt: string; body: Block[];
  tags?: string[]; // topic tags: shown under the article, used as meta keywords and article:tag
  extra: { takeaways?: string[]; blocks?: Block[]; faqs?: Faq[] };
};
export type LegalDoc = { slug: string; title: string; intro: string; updated: string; keyPoints: string[]; sections: [string, string[]][] };
export type Story = {
  slug: string; shot: string; type: string; location: string; chips: string[]; metric: string;
  flag?: string;    // country code of a flag in /assets/img/flags
  url: string;      // address shown in the screenshot's browser bar
  website?: string; // the client's live site; the card title and screenshot link to it
};
export type Country = { code: string; name: string; region: string; office: boolean };
type NamedLink = { name: string; logo: string; url: string };
type AiLink = NamedLink & { maker: string };

export const FEATURE_GROUPS = featuresData.groups as { id: string; title: string }[];
export const FEATURES = featuresData.items as Feature[];
export const SOLUTIONS = solutionsData as Solution[];
export const BLOG_CATEGORIES = postsData.categories as string[];
export const POSTS = postsData.items as Post[];
export const LEGAL = legalData as LegalDoc[];
export const SUCCESS = successData as Story[];
export const COUNTRIES = siteData.countries as Country[];
export const AI_PROMPT = siteData.aiPrompt;
export const AI_LINKS = siteData.aiLinks as AiLink[];
export const SOCIAL = siteData.social as NamedLink[];
export const PAYMENTS = siteData.payments as { name: string; logo: string }[];

export const featureBySlug = (slug: string) => FEATURES.find((f) => f.slug === slug);
export const groupTitle = (id: string) => FEATURE_GROUPS.find((g) => g.id === id)?.title ?? "";

// Blog publication dates for structured data
export const ISO_DATES: Record<string, string> = {
  "b2b-flight-portal-sub-agents": "2026-12-17",
  "bsp-reconciliation-travel-agency": "2026-12-17",
  "lcc-integration-travel-agency": "2026-12-17",
  "iata-golite-accreditation": "2026-12-17",
  "iata-accreditation-cost": "2026-12-17",
  "travel-management-pricing": "2026-12-17",
  "hajj-umrah-software": "2026-12-17",
  "omnichannel-inbox-travel-agency": "2026-12-17",
  "connect-to-gds-travel-agency": "2026-12-17",
  "travel-crm-software": "2026-12-18",
  "white-label-booking-engine": "2026-12-18",
  "travel-supplier-management": "2027-01-02",
  "travel-agency-software-saudi-arabia": "2027-01-01",
  "hotel-contracting-tour-operators": "2026-12-31",
  "travel-agency-kpis": "2026-12-30",
  "group-booking-management-travel-agency": "2026-12-29",
  "travel-quotation-software": "2026-12-28",
  "umrah-software-indonesia": "2026-12-27",
  "umrah-package-pricing": "2026-12-26",
  "travel-agency-software-bangladesh": "2026-12-25",
  "phptravels-vs-travelopro-vs-travelsuite-erp": "2026-12-25",
  "umrah-software-malaysia": "2026-12-25",
  "travel-agency-expense-management": "2026-12-21",
  "travel-agency-accounting-software": "2026-12-21",
  "amadeus-api-pricing": "2026-12-15",
  "hotel-api-travel-agency": "2026-12-15",
  "ai-agents-travel-agency": "2026-12-14",
  "sabre-api-pricing": "2026-12-14",
  "travel-agency-automation": "2026-12-10",
  "flight-booking-api-travel-agency": "2026-12-09",
  "travel-agency-technology-trends-2027": "2026-12-09",
  "best-travel-agency-software": "2026-12-04",
  "uae-e-invoicing-travel-agency": "2026-11-27",
  "tour-management-software-travel-agency": "2026-11-27",
  "visa-processing-software-travel-agency": "2026-11-23",
  "myinvois-e-invoicing-travel-agency": "2026-11-21",
  "zatca-e-invoicing-travel-agency": "2026-11-17",
  "iata-accreditation-travel-agency": "2026-11-06",
  "gds-integration-travel-agency": "2026-11-02",
  "travel-agency-software-buyers-guide": "2026-10-27",
  "digitize-hajj-umrah-agency": "2026-10-02", "b2b-agent-commission-payouts": "2026-09-24",
  "travel-agency-profit-and-loss": "2026-09-15", "whatsapp-for-travel-agencies": "2026-09-05",
  "ai-trip-planners": "2026-08-27", "choosing-a-travel-erp": "2026-08-18",
};

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
