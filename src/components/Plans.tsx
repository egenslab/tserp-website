import Link from "next/link";
import { WA } from "@/lib/content";

type Plan = {
  name: string;
  icon: string;
  sub: string;
  best: string;
  lead?: string;
  items: string[];
  featured?: boolean;
  enterprise?: boolean;
};

/** Plans are quoted, not priced on the site: every agency gets a written quote for its modules, users and branches. */
const PLANS: Plan[] = [
  {
    name: "Starter", icon: "i-rocket", sub: "For small agencies going digital", best: "1 branch · up to 3 staff users",
    items: ["Agency website + B2C booking", "Any 2 booking modules", "CRM, invoices & payments", "WhatsApp inbox", "Free setup & staff training"],
  },
  {
    name: "Growth", icon: "i-chart", sub: "For agencies with a sales team", best: "2 branches · up to 10 staff users",
    lead: "Everything in Starter, plus:",
    items: ["All 6+ booking modules", "Finance & accounting, expenses", "Messenger & Instagram inbox"],
  },
  {
    name: "Business", icon: "i-building", sub: "For B2B agencies & Hajj operators", best: "5 branches · unlimited users", featured: true,
    lead: "Everything in Growth, plus:",
    items: ["B2B agents with commission & payouts", "Full ERP: HR, help desk, workflows", "AI agents & AI trip planner", "E-invoicing in 8 countries", "GDS API integration as an add-on"],
  },
  {
    name: "Enterprise", icon: "i-globe", sub: "For consolidators & groups", best: "Unlimited users & branches", enterprise: true,
    lead: "Everything in Business, plus:",
    items: ["GDS API integrations", "Android & iOS apps", "Source code & custom development", "Dedicated account manager"],
  },
];

/** "Get a quote" opens WhatsApp with the chosen plan already written in the message. */
function QuoteButton({ plan, featured, enterprise }: { plan: string; featured?: boolean; enterprise?: boolean }) {
  const text = `Hi, I would like a quote for the TravelSuite ERP ${plan} plan.`;
  return (
    <a href={`${WA}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener" data-plan={plan} className={`btn btn-block ${featured ? "btn-lime" : "btn-forest"}`}>
      <svg className="ic fill"><use href="#i-wa" /></svg>{enterprise ? "Talk to sales" : "Get a quote"}
    </a>
  );
}

export default function Plans() {
  return (
    <>
      <ul className="plan-trust" aria-label="Included with every plan">
        <li><svg className="ic"><use href="#i-check" /></svg>One-time lifetime license</li>
        <li><svg className="ic"><use href="#i-check" /></svg>Free setup, data import & training</li>
        <li><svg className="ic"><use href="#i-check" /></svg>Lifetime updates</li>
        <li><svg className="ic"><use href="#i-check" /></svg>Live in 7–14 days</li>
      </ul>
      <div className="plans plans-quote">
        {PLANS.map((p) => (
          <div key={p.name} className={`plan${p.featured ? " featured" : ""}`}>
            {p.featured && <span className="badge">Most popular</span>}
            <div className="plan-top">
              <span className="f-ico plan-ico"><svg><use href={`#${p.icon}`} /></svg></span>
              <h3 data-no-i18n>{p.name}</h3>
            </div>
            <p className="plan-sub">{p.sub}</p>
            <p className="plan-scale">{p.best}</p>
            <QuoteButton plan={p.name} featured={p.featured} enterprise={p.enterprise} />
            <Link href="/contact" className="plan-demo">Book a free demo</Link>
            <ul>
              {p.lead && <li className="plan-lead">{p.lead}</li>}
              {p.items.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

/** How a quote works, shown under the plans on the pricing page. */
export function QuoteSteps() {
  const steps: [string, string, string][] = [
    ["i-chat", "Tell us about your agency", "The services you sell, your branches, staff and the integrations you need."],
    ["i-file", "Get a written quote", "A one-time license for the right plan, with any add-ons listed separately."],
    ["i-rocket", "Go live in 7–14 days", "Our team installs, sets up and trains your staff. Updates are included for life."],
  ];
  return (
    <div className="quote-steps">
      {steps.map(([icon, title, text], i) => (
        <div key={title} className="quote-step">
          <span className="qs-num">{i + 1}</span>
          <span className="f-ico"><svg><use href={`#${icon}`} /></svg></span>
          <h4>{title}</h4>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
