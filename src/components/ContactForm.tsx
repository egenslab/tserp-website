"use client";

import { useEffect, useState } from "react";
import { countryList, DIAL, englishName, timeZone, visitorCode } from "@/lib/country";
import { sendForm } from "@/lib/forms";
import { track } from "@/lib/track";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOURCES = [
  "Google search", "AI assistant (ChatGPT, Gemini…)", "Facebook", "Instagram", "LinkedIn", "YouTube", "TikTok",
  "WhatsApp", "Friend or colleague", "Existing customer", "Event or exhibition", "Other",
];

/** Digits of a local number, without spaces, symbols or leading zeros (the trunk prefix). */
const localDigits = (v: string) => v.replace(/\D/g, "").replace(/^0+/, "");

/**
 * Demo request form. The country is preselected from the visitor's time zone (no third-party lookup)
 * and sets the WhatsApp calling code. Validated in the browser, then emailed to the team through
 * Web3Forms (src/lib/forms.ts).
 */
export default function ContactForm() {
  const [invalid, setInvalid] = useState({ name: false, email: false, phone: false, country: false });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [country, setCountry] = useState("");
  const [countries, setCountries] = useState<{ code: string; name: string }[]>([]);
  const [phone, setPhone] = useState("");
  const [tz, setTz] = useState("");

  // Filled after load: the page is prerendered, so the visitor's time zone and language are only known in the browser.
  // Country names follow the site language and are rebuilt when the visitor switches it.
  useEffect(() => {
    const root = document.documentElement;
    const build = () => setCountries(countryList(root.lang || "en"));
    build();
    setCountry((c) => c || visitorCode());
    setTz(timeZone());
    const obs = new MutationObserver(build);
    obs.observe(root, { attributes: true, attributeFilter: ["lang"] });
    return () => obs.disconnect();
  }, []);

  const code = DIAL[country] ? `+${DIAL[country]}` : "+";
  const digits = localDigits(phone);

  // "All" ticks or clears the six listed services ("Others" stays a separate choice)
  const toggleAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const on = e.currentTarget.checked;
    e.currentTarget.form?.querySelectorAll<HTMLInputElement>('input[name="svc"]:not([value="Others"])').forEach((box) => { box.checked = on; });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const next = { name: name === "", email: !EMAIL.test(email), country: !DIAL[country], phone: digits.length < 6 || digits.length > 14 };
    setInvalid(next);
    if (next.name || next.email || next.country || next.phone) {
      setMsg({ ok: false, text: "Enter your name, country, WhatsApp number and a valid email address." });
      return;
    }
    setSending(true);
    setMsg({ ok: true, text: "Sending…" });
    const sent = await sendForm(form, `New demo request — ${String(data.get("company") ?? "").trim() || name}`);
    setSending(false);
    if (!sent) {
      setMsg({ ok: false, text: "Your message could not be sent. Please try again, or message us on WhatsApp at +880 13 2527 7120." });
      return;
    }
    setMsg({ ok: true, text: "Thanks. Our team will contact you within one business day." });
    track("lead", { lead_source: String(data.get("source") ?? ""), country: englishName(country) });
    form.reset();
    setPhone("");
  };

  return (
    <form className="contact-form" id="contactForm" noValidate onSubmit={onSubmit}>
      <div className="cf-head">
        <h2>Request a demo</h2>
        <p>A free 30-minute walkthrough with your own services and workflows. No obligation.</p>
      </div>
      <div className="row2">
        <label htmlFor="f-name">Full name<input id="f-name" name="name" required autoComplete="name" className={invalid.name ? "invalid" : undefined} /></label>
        {" "}
        <label htmlFor="f-company">Agency name<input id="f-company" name="company" autoComplete="organization" /></label>
      </div>
      <div className="row2">
        <label htmlFor="f-country">Country
          <select id="f-country" value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country" required className={invalid.country ? "invalid" : undefined}>
            <option value="">Select your country</option>
            {countries.map((c) => <option key={c.code} value={c.code} data-no-i18n="">{c.name}</option>)}
          </select>
        </label>
        {" "}
        <label htmlFor="f-email">Work email<input id="f-email" type="email" name="email" required autoComplete="email" className={invalid.email ? "invalid" : undefined} /></label>
      </div>
      <label htmlFor="f-phone">WhatsApp number
        <span className={invalid.phone ? "phone-field invalid" : "phone-field"} dir="ltr">
          <span className="phone-code" data-no-i18n="" dir="ltr">{code}</span>
          <input id="f-phone" type="tel" inputMode="tel" required autoComplete="tel-national" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} aria-describedby="f-phone-hint" />
        </span>
        <small id="f-phone-hint" className="field-hint">The code follows your country. Type the rest of your number; a leading 0 is removed.</small>
      </label>
      <input type="hidden" name="country" value={country ? englishName(country) : ""} />
      <input type="hidden" name="phone" value={digits ? `${code} ${digits}` : ""} />
      <input type="hidden" name="whatsapp_link" value={DIAL[country] && digits ? `https://wa.me/${DIAL[country]}${digits}` : ""} />
      <input type="hidden" name="timezone" value={tz} />
      <div className="row2">
        <label htmlFor="f-plan">Interested in <select id="f-plan" name="plan"><option>Business plan</option><option>Starter plan</option><option>Growth plan</option><option>Enterprise</option><option>Hajj & Umrah module</option></select> </label>
        {" "}
        <label htmlFor="f-size">Team size <select id="f-size" name="size"><option>1–5 staff</option><option>6–20 staff</option><option>21–50 staff</option><option>50+ staff</option></select> </label>
      </div>
      <fieldset className="checks">
        <legend>Services you sell</legend>
        <label><input type="checkbox" name="svc" defaultValue="Flights" />Flights</label>
        {" "}
        <label><input type="checkbox" name="svc" defaultValue="Hotels" />Hotels</label>
        {" "}
        <label><input type="checkbox" name="svc" defaultValue="Hajj & Umrah" />Hajj & Umrah</label>
        {" "}
        <label><input type="checkbox" name="svc" defaultValue="Visa" />Visa</label>
        {" "}
        <label><input type="checkbox" name="svc" defaultValue="Tours" />Tours</label>
        {" "}
        <label><input type="checkbox" name="svc" defaultValue="Transport" />Transport</label>
        {" "}
        <label><input type="checkbox" name="svc" defaultValue="Others" />Others</label>
        {" "}
        <label><input type="checkbox" name="svc" defaultValue="All services" onChange={toggleAll} />All</label>
      </fieldset>
      <label htmlFor="f-source">How did you find us?<select id="f-source" name="source" defaultValue=""><option value="">Select an option</option>{SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
      <label htmlFor="f-msg">Message<textarea id="f-msg" name="message" rows={3} placeholder="Number of agents, suppliers you use, anything else" /></label>
      {" "}
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-lime btn-block btn-lg" type="submit" disabled={sending}>Request a demo</button>
      <p className={msg ? `form-msg ${msg.ok ? "ok" : "err"}` : "form-msg"} id="formMsg" role="status">{msg?.text}</p>
      <ul className="cf-trust">
        <li><svg className="ic"><use href="#i-check" /></svg>Free and no obligation</li>
        <li><svg className="ic"><use href="#i-check" /></svg>Reply within one business day</li>
        <li><svg className="ic"><use href="#i-check" /></svg>30-minute online walkthrough</li>
      </ul>
    </form>
  );
}
