// Visitor's country, estimated in the browser from the device time zone (no third-party lookup).
// Falls back to the region in the browser language, then "Unknown".
import zones from "./timezones.json";
import dial from "./dialcodes.json";

const ZONES = zones as Record<string, string>;   // IANA time zone -> ISO country code (from the tz database)
export const DIAL = dial as Record<string, string>; // ISO country code -> calling code (from libphonenumber metadata)

export const timeZone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""; } catch { return ""; } };
const langRegion = () => /-([A-Z]{2})\b/.exec(typeof navigator === "undefined" ? "" : navigator.language)?.[1];

/** ISO code of the visitor's likely country, or "" when it cannot be told. */
export function visitorCode(): string {
  const code = ZONES[timeZone()] ?? langRegion() ?? "";
  return DIAL[code] ? code : "";
}

/** Country names in the given language, sorted, for every country with a calling code. */
export function countryList(lang: string): { code: string; name: string }[] {
  let names: Intl.DisplayNames | null = null;
  try { names = new Intl.DisplayNames([lang, "en"], { type: "region" }); } catch {}
  const list = Object.keys(DIAL).map((code) => ({ code, name: names?.of(code) ?? code }));
  return list.sort((a, b) => a.name.localeCompare(b.name, lang));
}

export function englishName(code: string): string {
  try { return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code; } catch { return code; }
}
