import Link from "next/link";
import Compare from "@/components/Compare";
import Plans, { QuoteSteps } from "@/components/Plans";
import { LifetimeIncludes, GoLive, PlanFinder, PricingProof } from "@/components/PricingSections";
import { FaqSection, JsonLd } from "@/components/ui";
import { WA, type Faq } from "@/lib/content";
import { breadcrumbLd, faqLd, pageMeta, type Crumb } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Travel ERP Pricing & Plans — TravelSuite ERP",
  description: "TravelSuite ERP plans for travel agencies, Hajj & Umrah operators and B2B consolidators: a one-time lifetime license with free setup and lifetime updates, quoted for your agency.",
  path: "/pricing",
});

const FAQS: Faq[] = [
  ["What is a lifetime license?", "A one-time payment for your plan. Our team installs TravelSuite ERP free of charge, sets up backups and SSL, and you receive lifetime updates, installed by our team."],
  ["Which plan should I start with?", "Small agencies selling two services usually start on Starter. Agencies with a sales team and accounts start on Growth. Hajj & Umrah operators, B2B consolidators and online travel agencies usually need Business. Our team can recommend a plan in a short call."],
  ["Can I change plans later?", "Yes. You can upgrade at any time and pay only the difference between the two licenses. Your data stays exactly where it is."],
  ["Why are prices not shown on the website?", "Every agency needs a different mix of modules, users, branches and integrations. Instead of a price list, we send a written quote for the plan and add-ons that fit your agency."],
  ["How do I get a quote and pay?", "Click Get a quote on a plan and tell our team about your agency on WhatsApp. We send a written quote, then an invoice with the payment options for your country. Quotes are in USD."],
  ["Is setup really free?", "Yes. Every plan includes setup of your domain, branding, modules and payment methods, import of your existing data from Excel and live training for your staff."],
  ["How long does it take to go live?", "Most agencies go live in 7 to 14 days. Larger setups, extra modules or custom development can take longer."],
  ["Are GDS and supplier fees included?", "No. Amadeus, Sabre, Travelport, Galileo and other suppliers charge their own fees under your contract with them. We quote separately for connecting and maintaining the integration."],
  ["Is there a free trial?", "We offer a guided demo with sample data so you can see your own workflows before you decide. Contact us to book one."],
  ["What if I want a refund?", "Refunds follow our refund policy, which explains what is covered and how to request one."],
];
const CRUMBS: Crumb[] = [["Home", "/"], ["Pricing", null]];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd(CRUMBS, "/pricing"), faqLd(FAQS)]} />
      <section className="page-hero">
        <div className="container">
          <span className="pill">Pricing</span>
          <h1>Plans that fit <span className="hl">your agency</span></h1>
          <p className="lead">Choose the plan that matches how you work and get a written quote for your agency. Every plan is a one-time lifetime license with free setup, training and lifetime updates.</p>
          <div className="hero-ctas">
            <a href={WA + "?text=" + encodeURIComponent("Hi, I would like a quote for TravelSuite ERP.")} target="_blank" rel="noopener" className="btn btn-lime btn-lg"><svg className="ic fill"><use href="#i-wa" /></svg>Get a quote</a>
            <Link href="/contact" className="btn btn-outline btn-lg">Book a free demo</Link>
          </div>
        </div>
      </section>
      <section className="section pricing-page" id="pricing">
        <div className="container">
          <Plans />
          <QuoteSteps />
          {" "}
          <Compare />
          <p className="note">Quotes are in USD and exclude supplier fees and VAT. Lifetime licenses include free installation and lifetime updates.</p>
        </div>
      </section>
      <PlanFinder />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Every plan includes</span>
            <h2>No hidden setup fees</h2>
          </div>
          <div className="includes">
            <div className="include">
              <span className="f-ico"><svg><use href="#i-rocket" /></svg></span>
              <div>
                <h4>Free setup</h4>
                <p>Domain, branding, modules and payment methods configured for you.</p>
              </div>
            </div>
            <div className="include">
              <span className="f-ico"><svg><use href="#i-users" /></svg></span>
              <div>
                <h4>Staff training</h4>
                <p>Live online sessions for your team, recorded for new joiners.</p>
              </div>
            </div>
            <div className="include">
              <span className="f-ico"><svg><use href="#i-file" /></svg></span>
              <div>
                <h4>Data import</h4>
                <p>Customers, agents and opening balances imported from Excel.</p>
              </div>
            </div>
            <div className="include">
              <span className="f-ico"><svg><use href="#i-shield" /></svg></span>
              <div>
                <h4>Secure backups</h4>
                <p>Daily backups and SSL on every cloud plan.</p>
              </div>
            </div>
            <div className="include">
              <span className="f-ico"><svg><use href="#i-spark" /></svg></span>
              <div>
                <h4>Regular updates</h4>
                <p>New features and fixes rolled out without downtime.</p>
              </div>
            </div>
            <div className="include">
              <span className="f-ico"><svg><use href="#i-headset" /></svg></span>
              <div>
                <h4>Local support</h4>
                <p>Help in English and বাংলা over WhatsApp, phone and email.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LifetimeIncludes />
      <GoLive />
      <PricingProof />
      <FaqSection faqs={FAQS} title="Questions about plans and billing" />
      <div className="container narrow pricing-refund"><p>Read our <Link href="/refund">refund policy</Link>, <Link href="/terms">terms</Link> and <Link href="/privacy">privacy policy</Link>.</p></div>
    </>
  );
}
