import json, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "post.json")
slug = "umrah-software-malaysia"
img = lambda k: f"/assets/img/blog/{slug}-{k}.jpg"

body = [
["p", "Umrah software for a Malaysian agency must do more than build packages. It should protect each jemaah's payment record, produce rooming and flight lists without retyping, and fit the MyInvois rules for packages that include flights. This guide shows what to check before you buy."],
["p", "It is written for owners and managers of Umrah agencies in Malaysia, from small family-run offices to operators with sub-agents across several states. Use it to prepare a shortlist, run a fair demo and plan the switch without disturbing your next departure."],

["h2", "Why Malaysian Umrah agencies need better records"],
["p", "Regulators and customers are both asking harder questions. In January 2026, Bernama reported that the Ministry of Tourism, Arts and Culture (MOTAC) had ordered agencies offering Umrah packages to secure a bank guarantee. The order followed the stranding of 36 pilgrims in Madinah."],
["p", "MOTAC also asks the public to check an agency's licence before paying. Agencies seeking the special Umrah licence must first complete the Umrah management course, known as KPPU."],
["p", "Software does not give you a licence or a guarantee. It helps you show, quickly and clearly, who paid, what was promised and what has been booked."],
["note", "General information, not legal advice. Check current requirements with MOTAC."],
["h3", "What families now ask before they pay"],
["ul", [
  "Is the agency licensed, and can I see the licence number?",
  "What exactly is included in the package, and which hotels are booked?",
  "How much have I paid so far, and what is the balance?",
  "What happens to my money if I cancel, or if the trip changes?"]],
["p", "An agency that answers these in one minute, from one screen, earns trust. An agency that has to check three spreadsheets and a chat history loses it."],

["h2", "What should Umrah software manage?"],
["p", "List the work your team repeats for every group. A good Umrah system covers each area below, and you should test each one with a real example."],
["table", ["Area", "What to look for", "Test it by asking"], [
  ["Jemaah file", "Passport, photo, family link, visa status", "Show me every incomplete file for this group"],
  ["Package", "Flights, Makkah and Madinah hotels, transport, ziyarah", "Change one hotel rate and show the new margin"],
  ["Rooming", "Double, triple and quad sharing", "Move one family to another room"],
  ["Payments", "Deposit, instalments, balance and receipts", "Show who is overdue today"],
  ["Group lists", "Flight manifest and rooming list", "Export both lists now"],
  ["Sub-agents", "Own login, commission and balance", "Register a jemaah as an agent"],
  ["Accounts", "Cost and profit per group", "Show the profit after one cancellation"]]],
["image", img("checklist"), "What Umrah software should manage for a Malaysian agency: files, packages, rooming, payments and profit", "Test each area with a real past group."],
["read", "Hajj and Umrah software: what to look for before you buy", "/blog/hajj-umrah-software"],

["h2", "Four kinds of Umrah software, compared"],
["p", "Agencies usually choose between four routes. Each can work, but they suit different sizes and stages, and the cost of each shows up in different places."],
["table", ["Route", "Works well when", "Where it breaks"], [
  ["Spreadsheets and chat", "A few small groups a year", "Balances, rooming changes and staff turnover"],
  ["General accounting software", "Accounts are the main worry", "No jemaah files, rooms or group lists"],
  ["Umrah or travel software", "Several groups and sub-agents", "Check e-invoicing and local language support"],
  ["Custom development", "Very specific processes", "Cost, timeline and dependence on one developer"]]],
["p", "Most growing agencies move from spreadsheets to a travel system that includes accounts, because the problems they feel first are payments, balances and rooming changes. Custom development makes sense only when you have processes no ready product can cover and a budget to maintain the code."],

["h2", "MyInvois: the Umrah software check many buyers miss"],
["p", "Umrah sales have their own e-invoicing traps, because one package can involve a deposit, several instalments, a change and a refund."],
["p", "LHDN's current guidance exempts most businesses with annual turnover below RM3 million, although some related companies are not exempt. If your agency is above the threshold, these points from LHDN's tourism FAQ matter."],
["table", ["Situation", "What it means"], [
  ["Package includes a flight", "Issue an individual e-invoice to the customer"],
  ["Refundable deposit", "No e-invoice when you collect it"],
  ["Non-refundable deposit", "E-invoice when you collect it"],
  ["Error found within 72 hours of validation", "The e-invoice can be cancelled"],
  ["Change after 72 hours", "Use a credit, debit or refund note"]]],
["p", "So ask the vendor to show how the system marks a deposit as refundable or non-refundable. If it cannot, your accounts team will track that by hand."],
["p", "Our MyInvois guide for travel agencies explains the phases, exemptions and the end of the relaxation period on 31 December 2027. Rules have changed several times, so confirm them with LHDN or your tax adviser."],
["note", "General information, not tax advice. Confirm how the rules apply to your agency with LHDN or a tax adviser."],
["read", "MyInvois e-invoicing for travel agencies: Malaysia guide for 2027", "/blog/myinvois-e-invoicing-travel-agency"],

["h2", "Ringgit prices, riyal costs"],
["p", "You sell in ringgit, but many costs arrive in Saudi riyal or US dollars. A small currency move or a late hotel change can remove much of the margin on a full group."],
["p", "Ask the vendor to show these three figures for any group."],
["ul", [
  "The exchange rate used when the package was priced.",
  "The rate when each supplier was paid.",
  "The difference in the group's final profit."]],
["p", "Here is a simple example with made-up figures for a group of 40."],
["table", ["Item", "Planned", "Actual"], [
  ["Income", "RM360,000", "RM360,000"],
  ["Flights", "RM140,000", "RM140,000"],
  ["Hotels in Makkah and Madinah", "RM130,000", "RM136,500"],
  ["Transport, visa and services", "RM54,000", "RM55,500"],
  ["Profit", "RM36,000", "RM28,000"]]],
["note", "Example data."],
["p", "The group still made money, but RM8,000 less than planned. You want to see that before pricing the next departure, not at the end of the year."],
["image", img("profit"), "Example Umrah group profit in ringgit: planned versus actual after hotel and transport costs rose", "Example data: planned versus actual profit for one group."],

["h2", "Instalments and trust"],
["p", "Families may pay for months before they fly. Each payment should create a receipt and update the balance at once."],
["p", "Look for reminders before each due date, a clear cancellation record and a statement you can send when a customer asks. The statement should show the package, amount paid, balance and refund terms."],
["p", "Ask each vendor which payment methods its system records and whether online payment is built in. In TravelSuite ERP, staff record cash, bank transfer and cheque payments against the invoice, and online card gateways are not built in yet, so ask our team about the options for Malaysia."],
["cta", "Still tracking instalments in a spreadsheet?", "Book a free demo and bring one past group. We will show each jemaah's payments, balance and the group's profit in one place."],

["h2", "Cancellations, changes and refunds"],
["p", "Cancellations are where Umrah records most often go wrong. A jemaah cancels after paying three instalments, the hotel keeps part of the deposit, the airline charges a penalty and the family expects a clear answer about what comes back to them."],
["p", "Good software records each step against the jemaah's file: the cancellation date, the supplier charges, the amount refunded and the payment method. The group's profit then updates by itself, and the accounts show the refund linked to the original payment."],
["table", ["Step", "What the record should show"], [
  ["Cancellation request", "Date, reason and who approved it"],
  ["Supplier charges", "What each hotel, airline or provider keeps"],
  ["Refund amount", "Paid so far, less charges, as agreed in your terms"],
  ["Refund payment", "Method, date and link to the original payment"],
  ["E-invoice follow-up", "Credit or refund note where MyInvois applies"]]],
["p", "Ask the vendor to cancel one jemaah from a past group during the demo. Watch whether the room is freed, the balance changes and the profit updates without anyone touching a spreadsheet."],
["h3", "Questions to ask every vendor"],
["ul", [
  "Can we see each jemaah's payments, balance and documents on one screen?",
  "How does the system mark a deposit as refundable or non-refundable?",
  "Which screens are available in Malay today?",
  "Can a group leader see the rooming list on a phone?",
  "Can we export all jemaah, payments and balances ourselves?",
  "Which features are live today, and which are planned?"]],

["h2", "How agency software works with Nusuk"],
["p", "Agency software does not replace official Saudi platforms. Nusuk is run under the Saudi Ministry of Hajj and Umrah, and visa and permit steps follow official channels."],
["p", "Your software should keep passport data accurate and export clean lists, so your team is not correcting names at the last minute. Be careful with any vendor that promises to bypass an official step."],

["h2", "Sub-agents and group leaders"],
["p", "Many Malaysian agencies grow through sub-agents in other towns and through group leaders who bring families from their community. Both need clear records, or commission disputes start as soon as the group returns."],
["table", ["Need", "What to check"], [
  ["Sub-agent login", "Agents register their own jemaah and see only their bookings"],
  ["Commission", "Set per package or per agent, and shown before payout"],
  ["Balance", "What each agent has collected and still owes you"],
  ["Group leader view", "Rooming and contact lists for the leader's group only"]]],
["p", "Ask the vendor to register a jemaah through a sub-agent, take a payment and then show the agent's commission and balance. If the numbers need a calculator, the system will not settle disputes for you."],
["read", "B2B travel agent commission: tracking sales from booking to payout", "/blog/b2b-agent-commission-payouts"],

["h2", "Language and daily use"],
["p", "Your office staff, mutawif and sub-agents may prefer different languages. Ask to see the screens your team will use every day in Malay and English, not only the public website."],
["p", "Also test on a phone. A group leader in Madinah needs the rooming list and contact numbers without opening a laptop."],
["h3", "Messages to jemaah"],
["p", "Most families ask questions on WhatsApp. A shared team inbox keeps those conversations linked to the customer's file, so any staff member can see what was promised. Use short, clear templates for the messages you send most often."],
["quote", "Hello. Your next instalment for the March Umrah package is due on 15 February. Your balance after this payment will be shown on your statement. Reply here if you have any questions."],
["note", "Example message. Dates and package names are placeholders."],

["h2", "A 45-minute Umrah software demo script"],
["p", "Give every vendor the same task, using a past group with private details removed."],
["ol", [
  "Build a 12-day package with two hotels and return flights.",
  "Register a family of four in one quad room.",
  "Take a non-refundable deposit and set three instalments.",
  "Add a sub-agent with commission.",
  "Change the Makkah hotel after two payments.",
  "Cancel one jemaah and record a partial refund.",
  "Export the manifest and rooming list.",
  "Show the group's profit in ringgit."]],
["p", "Count how many times the vendor leaves the system or says a feature is coming. Those are the gaps your staff will fill."],
["image", img("demo"), "A 45-minute Umrah software demo script for Malaysian agencies", "Same group, same eight steps, for every vendor."],

["h2", "Scoring the vendors after the demo"],
["p", "Score each vendor on the same sheet straight after its demo, while the details are fresh. Ask the staff who will use the system every day to score too, not only the owner."],
["table", ["Area", "Weight", "What a high score means"], [
  ["Jemaah files and documents", "20%", "Missing items are visible for the whole group"],
  ["Payments and instalments", "25%", "Balances and overdue amounts are right at once"],
  ["Rooming and group lists", "20%", "Lists export cleanly with no retyping"],
  ["Accounts and profit", "20%", "Profit is correct after a change and a cancellation"],
  ["Support and language", "15%", "Clear answers in Malay or English"]]],
["note", "Example weights. Change them to match your agency."],

["h2", "Before each departure: a group checklist"],
["p", "Whatever system you choose, the week before a group flies should run from one list. Ask the vendor to show where each item lives in the software."],
["ul", [
  "Every passport checked against the booking name.",
  "Visa status confirmed for every jemaah.",
  "Final rooming list sent to each hotel.",
  "Flight manifest checked with the airline.",
  "Transport list shared with the provider in Saudi Arabia.",
  "All balances paid, or approved exceptions noted.",
  "Group leader has contacts and lists on a phone."]],

["h2", "Season planning and package pricing"],
["p", "Umrah demand rises around school holidays and Ramadan, and hotel rates near the Haram rise with it. Price each departure from current supplier rates, not last season's sheet, and keep a margin for currency and late changes."],
["ol", [
  ["Load supplier rates:", "hotels, flights, transport and services, with the currency of each."],
  ["Build the package:", "nights in Makkah and Madinah, room types and what is included."],
  ["Set the selling price:", "per room type, with the margin you need after all costs."],
  ["Set payment terms:", "deposit, instalment dates and cancellation rules."],
  ["Review before each departure:", "compare actual costs with the plan and adjust the next price."]]],
["p", "Software helps most at the last step. When costs post against the group as they are paid, you see the real margin while there is still time to change the next departure's price."],
["h3", "Reports the owner should see every week"],
["ul", [
  ["Collections:", "instalments received this week and what is overdue."],
  ["Seats and rooms:", "how full each departure is, by room type."],
  ["Supplier dues:", "hotel and transport payments due in the next seven days."],
  ["Group profit:", "planned and actual for groups that have returned."],
  ["Sub-agent balances:", "what each agent has collected and owes."]]],
["read", "How to digitize your Hajj & Umrah agency before the next season", "/blog/digitize-hajj-umrah-agency"],

["h2", "Protecting jemaah data"],
["p", "An Umrah agency holds passports, photos, family links and payment records for every customer. Treat that data with care. Give each staff member their own login, limit who can export lists or change payments, and remove access on the day someone leaves."],
["p", "Ask each vendor where data is stored, how backups are made and how you can export everything if you leave. Malaysia's Personal Data Protection Act applies to commercial use of personal data, so check your obligations with an adviser and make sure the software helps rather than hinders."],

["h2", "When should you switch?"],
["p", "Switch between busy periods, not a few weeks before a large departure. Move future groups first and finish groups already in progress in your old records if they leave soon."],
["table", ["Week", "Work"], [
  ["Week 1", "Clean customer data, check passport details and list open balances"],
  ["Week 2", "Set up packages, hotels, users and sub-agents"],
  ["Week 3", "Run one test group and train staff"],
  ["Week 4", "Take new bookings only in the new system"]]],
["flow", ["Clean data", "Set up packages", "Test one group", "Train staff", "Go live"], "A four-week switch between seasons."],

["h2", "Where TravelSuite ERP fits"],
["p", "We make TravelSuite ERP, so test our claims the same way. The Hajj and Umrah module covers pilgrim files, packages, group and room allocation, visa and document status, instalments with due reminders, manifests and rooming lists, and profit by group. We have an office in Malaysia."],
["table", ["Need", "Plan"], [
  ["Hajj and Umrah module with accounting", "Growth, $799 one-time"],
  ["Sub-agents with commission and payouts", "Business, $1,499 one-time"],
  ["Direct GDS integration", "Enterprise, or an add-on for Business"]]],
["note", "Plans are priced in USD, exclude supplier fees and tax, and were checked on 25 December 2026. See the pricing page for current details."],
["lp", "Know this before you buy.", "E-invoicing for Malaysia, including MyInvois, is being added on the Business plan. Ask our team for the go-live date, and do not plan around it until you have that date in writing."],
["lp", "It may not suit you", "if you run only a few small groups each year and your current records already balance."],
["cta", "Bring one past group to a demo", "Book a free session and we will run its rooms, instalments and profit with you in TravelSuite ERP."],

["sources", [
  ["Bernama: MOTAC orders bank guarantees for Umrah agencies", "https://bernama.com/en/news.php?id=2510089"],
  ["MOTAC: KPPU and licensing courses", "https://www.motac.gov.my/en/operating-course/"],
  ["LHDN: e-Invoice FAQs for the tourism sector", "https://www.hasil.gov.my/media/w2cbhy3e/lhdnm_tourism_faqs.pdf"],
  ["Nusuk: official platform", "https://www.nusuk.sa/en/about/"]]],
["links", [
  ["Hajj & Umrah", "/features/hajj"],
  ["Finance & Accounting", "/features/finance"],
  ["Omnichannel inbox", "/features/omnichannel"],
  ["Hajj & Umrah agencies", "/solutions/hajj-umrah"],
  ["E-invoicing in Malaysia", "/e-invoicing/malaysia"],
  ["Pricing", "/pricing"]]],
["p", "Good Umrah software lets you answer every family's question from one screen and see each group's profit before it flies. Book a free demo of TravelSuite ERP and test it with one of your own past groups."],
]

faqs = [
 ["What is Umrah software?", "It is a system that manages an Umrah agency's packages, jemaah files, rooms, payments, group lists and accounts in one place. It replaces separate spreadsheets and chat messages, so staff can answer a family's questions from one screen and the owner can see the profit of each group before it departs."],
 ["Does Umrah software replace a MOTAC licence?", "No. Licensing, the KPPU course and any bank guarantee are separate requirements set by MOTAC. Software only helps you keep organised records of who paid, what was promised and what has been booked, which makes it easier to answer customers and regulators."],
 ["Can I put Umrah packages in a consolidated e-invoice?", "Not when the package includes a flight ticket, according to LHDN's tourism FAQ. Those sales need individual e-invoices. Agencies below the RM3 million turnover threshold are generally exempt. Confirm how the rules apply to your agency with LHDN or a tax adviser."],
 ["Does Umrah software apply for visas?", "Usually it stores documents and tracks status, while the application goes through official channels such as Nusuk and your Saudi service provider. Ask each vendor exactly where its work stops, and be careful with any promise to bypass an official step."],
 ["How much does Umrah software cost in Malaysia?", "Vendors charge by subscription, licence, user or booking. Compare the three-year total including users, branches and support. In TravelSuite ERP, the Growth plan with the Hajj and Umrah module and accounting is a one-time licence of $799, excluding supplier fees and tax."],
 ["How long does setup take?", "Most TravelSuite ERP agencies go live in 7 to 14 days, including data import and training. Allow about a month if you want to clean old data and run a full test group first, and plan the switch between seasons rather than just before a large departure."],
]

post = {
 "slug": slug, "cat": "Hajj & Umrah", "icon": "i-kaaba", "color": "#0f5c4a",
 "cover": img("guide"),
 "date": "25 December 2026",
 "title": "Umrah software in Malaysia: what agencies should check before buying",
 "seoTitle": "Umrah Software Malaysia: What to Check Before You Buy",
 "metaDescription": "Buying Umrah software in Malaysia? Check jemaah files, rooming, instalments, MyInvois rules and ringgit profit with this practical demo script.",
 "excerpt": "Jemaah files, rooming, instalments, MyInvois rules and ringgit profit: what Malaysian Umrah agencies should test before they buy, with a demo script.",
 "tags": ["Umrah Software Malaysia", "Umrah Agency", "MyInvois", "Jemaah Management", "Hajj and Umrah Software", "Malaysia"],
 "body": body,
 "extra": {"takeaways": [
   "Keep one file per jemaah for passport, visa, room and payments",
   "Packages that include a flight need an individual e-invoice, not a consolidated one",
   "Record refundable and non-refundable deposits separately",
   "MOTAC has ordered bank guarantees for agencies that offer Umrah packages",
   "Test the software with one past group, including a cancellation"],
   "faqs": faqs},
 "keywords": {"primary": "Umrah software Malaysia", "secondary": ["Umrah agency software Malaysia", "sistem pengurusan umrah", "Umrah package software", "jemaah management system", "MyInvois travel agency"]},
 "image_specs": {
   "checklist": {"kind": "checklist", "eyebrow": "Umrah software", "title": "What it should manage", "items": ["Jemaah files", "Package costing", "Rooming", "Instalments", "Group lists", "Sub-agents", "Profit per group"]},
   "profit": {"kind": "compare", "eyebrow": "Example data: one group", "title": "Planned vs actual profit", "columns": [
     {"name": "Planned", "points": ["Income RM360,000", "Costs RM324,000", "Profit RM36,000"]},
     {"name": "Actual", "points": ["Income RM360,000", "Costs RM332,000", "Profit RM28,000"]}]},
   "demo": {"kind": "steps", "eyebrow": "45-minute demo", "title": "One group, every vendor", "steps": ["Build package", "Register family", "Deposit and instalments", "Change hotel", "Cancel and refund", "Profit in ringgit"]}},
}

exec(open(os.path.join(os.environ.get("REPO", "."), "tools/blog/tail.py")).read())
