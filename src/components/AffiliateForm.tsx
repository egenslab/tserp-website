"use client";

import { useEffect, useState } from "react";
import { countryList, DIAL, englishName, visitorCode } from "@/lib/country";
import { sendForm } from "@/lib/forms";
import { track } from "@/lib/track";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Digits of a local number, without spaces, symbols or leading zeros (the trunk prefix). */
const localDigits = (v: string) => v.replace(/\D/g, "").replace(/^0+/, "");

/**
 * Affiliate application form. Country (preselected from the visitor's time zone) and WhatsApp number are required,
 * as on the demo form. Validated in the browser, then emailed to the team through Web3Forms (src/lib/forms.ts).
 */
export default function AffiliateForm() {
  const [invalid, setInvalid] = useState({ name: false, email: false, phone: false, country: false });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [country, setCountry] = useState("");
  const [countries, setCountries] = useState<{ code: string; name: string }[]>([]);
  const [phone, setPhone] = useState("");

  // Filled after load: the page is prerendered, so the visitor's time zone and language are only known in the browser.
  useEffect(() => {
    const root = document.documentElement;
    const build = () => setCountries(countryList(root.lang || "en"));
    build();
    setCountry((c) => c || visitorCode());
    const obs = new MutationObserver(build);
    obs.observe(root, { attributes: true, attributeFilter: ["lang"] });
    return () => obs.disconnect();
  }, []);

  const code = DIAL[country] ? `+${DIAL[country]}` : "+";
  const digits = localDigits(phone);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next = {
      name: String(data.get("name") ?? "").trim() === "",
      email: !EMAIL.test(String(data.get("email") ?? "").trim()),
      country: !DIAL[country],
      phone: digits.length < 6 || digits.length > 14,
    };
    setInvalid(next);
    if (next.name || next.email || next.country || next.phone) {
      setMsg({ ok: false, text: "Enter your name, country, WhatsApp number and a valid email address." });
      return;
    }
    setSending(true);
    setMsg({ ok: true, text: "Sending…" });
    const sent = await sendForm(form, `New affiliate application — ${String(data.get("name") ?? "").trim()}`);
    setSending(false);
    if (!sent) {
      setMsg({ ok: false, text: "Your message could not be sent. Please try again, or message us on WhatsApp at +880 13 2527 7120." });
      return;
    }
    setMsg({ ok: true, text: "Thanks for applying. We'll review your application and reply within two business days." });
    track("affiliate");
    form.reset();
    setPhone("");
  };

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit}>
      <h2>Apply to become an affiliate</h2>
      <div className="row2">
        <label htmlFor="a-name">Full name<input id="a-name" name="name" required autoComplete="name" className={invalid.name ? "invalid" : undefined} /></label>
        {" "}
        <label htmlFor="a-email">Email<input id="a-email" type="email" name="email" required autoComplete="email" className={invalid.email ? "invalid" : undefined} /></label>
      </div>
      <div className="row2">
        <label htmlFor="a-country">Country
          <select id="a-country" value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country" required className={invalid.country ? "invalid" : undefined}>
            <option value="">Select your country</option>
            {countries.map((c) => <option key={c.code} value={c.code} data-no-i18n="">{c.name}</option>)}
          </select>
        </label>
        {" "}
        <label htmlFor="a-phone">WhatsApp number
          <span className={invalid.phone ? "phone-field invalid" : "phone-field"} dir="ltr">
            <span className="phone-code" data-no-i18n="" dir="ltr">{code}</span>
            <input id="a-phone" type="tel" inputMode="tel" required autoComplete="tel-national" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} aria-describedby="a-phone-hint" />
          </span>
          <small id="a-phone-hint" className="field-hint">The code follows your country. Type the rest of your number; a leading 0 is removed.</small>
        </label>
      </div>
      <input type="hidden" name="country" value={country ? englishName(country) : ""} />
      <input type="hidden" name="phone" value={digits ? `${code} ${digits}` : ""} />
      <input type="hidden" name="whatsapp_link" value={DIAL[country] && digits ? `https://wa.me/${DIAL[country]}${digits}` : ""} />
      <div className="row2">
        <label htmlFor="a-site">Website or channel<input id="a-site" name="website" type="url" placeholder="https://" /></label>
        {" "}
        <label htmlFor="a-type">I am a <select id="a-type" name="type"><option>Blogger or content creator</option><option>YouTuber or influencer</option><option>Web or IT agency</option><option>Travel consultant or trainer</option><option>TravelSuite ERP customer</option><option>Other</option></select> </label>
      </div>
      <label htmlFor="a-msg">How will you promote TravelSuite ERP?<textarea id="a-msg" name="message" rows={4} placeholder="Your audience, the countries you reach, how many agencies you know" /></label>
      {" "}
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-lime btn-block btn-lg" type="submit" disabled={sending}>Submit application</button>
      <p className={msg ? `form-msg ${msg.ok ? "ok" : "err"}` : "form-msg"} role="status">{msg?.text}</p>
    </form>
  );
}
