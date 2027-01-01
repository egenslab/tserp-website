# Daily blog schedule (26 Dec 2026 to 2 Jan 2027)

One post per day, published in all 8 languages. Date in posts.json and ISO_DATES = the publish day.

| Day | Date | Slug | Category | Primary keyword |
|---|---|---|---|---|
| 1 | 26 December 2026 | umrah-package-pricing | Hajj & Umrah | Umrah package pricing |
| 2 | 27 December 2026 | umrah-software-indonesia | Hajj & Umrah | Umrah software Indonesia |
| 3 | 28 December 2026 | travel-quotation-software | Guides | travel quotation software |
| 4 | 29 December 2026 | group-booking-management-travel-agency | Guides | group booking management |
| 5 | 30 December 2026 | travel-agency-kpis | Finance | travel agency KPIs |
| 6 | 31 December 2026 | hotel-contracting-tour-operators | B2B | hotel contracting software |
| 7 | 1 January 2027 | travel-agency-software-saudi-arabia | Guides | travel agency software Saudi Arabia |
| 8 | 2 January 2027 | ndc-explained-travel-agency | Guides | NDC for travel agencies (needs www.iata.org; if blocked, publish the Reserve row instead) |
| Reserve | (use if a row is blocked) | travel-supplier-management | Guides | travel supplier management (base claims on the vendors feature) |

## Pipeline for each post
1. Write `<scratch>/<slug>/build.py` following tools/blog/BRIEF.md (model: tools/blog/examples/*.build.py, run with
   REPO=<repo root>). Claims only from features.json, Plans.tsx, PricingSections.tsx, einvoice.json; official sources only.
2. `python3 tools/blog/check.py post.json` until OK (2,500+ words, 3+ read links).
3. art.json (see examples) then `PW_NODE_PATH=/opt/node-tools/node_modules python3 tools/blog/art.py art.json`; look at the images.
4. Insert into src/content/posts.json at index 0, add ISO_DATES in src/lib/content.ts, add 1-2 read cards from related posts.
5. `npm run build`, commit, push; `python3 tools/blog/i18n_job.py extract <log> <job>`; 8 translator agents per
   TRANSLATE.md; validate each; merge; rebuild until "every visible text is translated in all languages."
6. Commit, push, deploy to hostinger-deploy (fast-forward only), wait ~3 min, check the live URL returns 200.
