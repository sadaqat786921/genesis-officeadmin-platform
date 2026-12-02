# Genesis · Office Admin (Figma Make)

Clickable prototype of the **Office Admin** portal (signed in as Emma Thompson). It is built from the Supervisor platform (`sadaqat786921/genesis-supervisor-platform`) for Landlord Service Plans (LSP) and keeps the same client-approved design, the client-approved design **"Dashboard Variation 04"** (Figma: Genesis page, node 342:2369, and the "Genesis · Design System" section). React 19 + Vite + TypeScript, running inside Figma Make.

## Do not redesign
The client has approved this design. When editing:
- Keep the layout: a 264px white sidebar card on the left (logo, 5 menu groups, live counts, the user at the bottom), with content on the right inside 24px page padding and 20px gaps between blocks.
- Keep the colours, font, radii and shadows listed below. Use the CSS variables in `src/styles/app.css` and never hard-code new colours.
- Keep the existing classes and components (`.card`, `.kpi`, `.chip`, `.btn`, `Drawer`, `Modal`, `Tabs` and so on). Add new screens by reusing them.
- Do not add Tailwind's base reset (preflight). `src/index.css` loads only Tailwind's theme and utilities, on purpose.
- Tailwind utilities are switched on, so never name a custom class after a Tailwind utility (`outline`, `ring`, `shadow`, `border`, `hidden`…). That is why the outline button uses the class `.btn.line` and the dashboard ring uses `.gring`.
- Do not swap the icon set (lucide-react, stroke width 1.8) or the font (Montserrat).
- Images are relative paths under `public/images/` (`images/home1.jpg`). Keep them as normal git files, not LFS.
- Besides React, only two packages are needed: `react-router-dom` and `lucide-react`. If an import fails, add the missing package to package.json — never delete screens or swap libraries.
- Routing uses `HashRouter`. Paths look like `#/landlords/L1`.

## Design tokens (`src/styles/app.css`)
| Token | Value |
|---|---|
| Font | Montserrat 400/500/600/700/800 (self-hosted in `src/fonts`, loaded by `src/styles/fonts.css` — no font package needed) |
| Page background | `#F3F5F9` |
| Surface (cards) | `#FFFFFF`, border `#E9EDF3`, radius 22, padding 20, shadow `0 8px 24px rgba(15,24,40,.04)` |
| Brand navy | `#153D91` (hover `#0F3279`, subtle `#EEF3FC`) |
| Deep navy (hero / inverse) | `#001649` |
| Accent green | `#5BAF00` |
| Text | primary `#0F1828`, secondary `#475467`, tertiary `#667085`, placeholder `#98A2B3` |
| Status | ok `#3C7300` / `#E8F4DB` · warning `#B54708` / `#FEF0C7` · error `#C8102E` / `#FDE8EB` · info `#0B6FB8` / `#E0F2FE` |
| Radius | 6, 8, 10, 12 (buttons and inputs), 14, 20 (sidebar), 22 (cards), 24 (hero), 999 (chips) |
| Type | H1 24/800 · H2 15/700 · metric 26/800 · body 13/500 · small 12.5/500 · caption 11/500 · hero number 56/800 |

## Office Admin rules (this portal)
- Signed in as `ME` = Emma Thompson (`src/data.ts`: `ME`, `ME_NAME`, `SUPERVISOR`). Demo login: any email/password, code `123456`.
- The store (`src/store.tsx`, `SCOPE`) loads only her work: her landlords and their homes, her client homes, her enquiries, applicants and tasks, and everything linked to those homes. She never sees other Office Admins' homes.
- Sidebar: My Work (My Day, My Tasks, Enquiries) · Homes & People · Work (Clients, Contractors, Jobs, Inspections) · Checks & Money (Safety, Rent & Invoices) · Supervisor & Records (Sent to Supervisor, My History). No Team Work, Sign-Ups, Approvals, Support Access or Reports.
- She CAN: contact enquiries, move home seekers to Lettings, run Lettings stages 1–4 and 6–7, price jobs, **approve or decline jobs under the landlord's job limit** (the contractor gets them straight away), assign contractors, send the landlord a quote when the Supervisor sends an over-limit job to the landlord, check photo proof, approve finished work, send invoices and quotes, book and lock inspections, upload certificates, record rent, send reminders and statements, add properties, generate Property Management Plans and job reports.
- Only the SUPERVISOR can (these go to **Sent to Supervisor**, `src/pages/Requests.tsx`): create landlords (duplicate check first), decide jobs over the landlord's job limit (manage under the plan, send to the landlord, or decline), approve a tenant (Lettings stage 5), unlock locked records, change a plan, pause/resume/remove contractors, pay landlords.
- Each waiting request has a dashed "Prototype: the Supervisor's answer" box (`DemoAnswer`) so the next step of the flow can be shown without the Supervisor portal.

## Structure
- `src/main.tsx`: entry point. It wraps the app in HashRouter, then StoreProvider, then App, and loads `styles/fonts.css` (Montserrat), `index.css` and `styles/app.css`.
- `src/pages/Landing.tsx`: public website at `#/home` (Services with "Full management & Maintenance" highlighted, Plans, the Genesis platform shown as two phone mockups (landlord app home and tenant app home), About, Contact Us / "Join our Platform", FAQ; the header "Join Waitlist" button and portal buttons open a waitlist modal). Styles are the `.lp-` section at the end of `app.css`.
- `src/App.tsx`: the login gate (`#/login`), then the sidebar plus the page for the current route.
- `src/Shell.tsx`: sidebar menu (`NAV`), page header (global search, alerts, calendar), breadcrumbs and Login (sign in, then a 6-digit security code; demo code `123456`; 5 wrong tries lock the account).
- `src/ui.tsx`: shared UI. Chip, Btn, IBtn, Card, Avatar, Bar, Tabs, MiniSearch, Drawer, Modal, Field, Text, Select, KV, Note, Steps, Toasts, Reason (a modal that requires a reason), Kpi.
- `src/store.tsx`: shared demo state, plus `go(route, id)`, `toast()` and `log()`. Every action writes to Records & History.
- `src/data.ts`: sample data. Demo "today" is 15 Oct 2026.
- `src/pages/Today.tsx` is **My Day**, `Tasks.tsx` is **My Tasks**, `Requests.tsx` is **Sent to Supervisor** (requests, repair approvals, repair budgets), `Records.tsx` is **My History** (ask to unlock).
- `src/pages/` (every list row or card opens its own detail page at `#/<section>/<id>`):
  - `Enquiries.tsx`: list + detail (given to you → contacted → ask Supervisor to create landlord / move to Lettings, close with confirmation).
  - `Landlords.tsx`: list + detail (properties, safety checks with done date/time, inspections, jobs, invoices, communication).
  - `Lettings.tsx`: 7-stage kanban + applicant detail page.
  - `Tenants.tsx`: Live / Moving out / Moved out + tenant profile (rent, KYC, home, communication, issues, move-out).
  - `Properties.tsx`, `Clients.tsx` (letting agents), `Contractors.tsx`, `Jobs.tsx` (job page shared with Clients), `Inspections.tsx`, `Safety.tsx` (Compliance Centre), `Rent.tsx` (payouts are view-only).
  - `PropertyExtras.tsx`: property History (everything, earlier certificate versions kept) and Rent & invoices tabs. `PropertyPlan.tsx`: Property Management Plan (P1-10): check gaps → preview → save version → PDF; saved versions never change.
  - `docs.tsx`: the LSP paper template (`DocSheet`) used for quotes, invoices, job reports and plans; `InvoiceModal` (view, mark paid), `JobReportModal`. `QuoteBuilder` is no longer used.
  - `Editor.tsx` (same file in both portals): full-page **Create quote / Create invoice** at `#/clients/quote~<job|new>[~client]`, `#/jobs/quote~<job>`, `#/jobs/invoice~<job>`, `#/rent/invoice~new`. Customer, email, Cc, Bill to, number, dates (quote: expiry, accepted by/date; invoice: terms, due date), site address; a "Product or service" table that searches the saved list (`CATALOGUE` in data.ts, `catalogue` in the store) by code or name, with "Add 'X' as a new product or service" to save a new code for next time; drag to reorder, clear all lines, discount (% or £), note to customer, payment instructions, hidden memo, attachments with "Attach to email". Preview shows the LSP template (the customer sees the name and description, never the code). Save and send opens an Outlook email with the PDF, the ticked attachments and the LSP email signature (logo, name, role, contact, address, company number).
  - `pipeline.tsx` (same file in both portals): the pipeline board used by Lettings and Planned Switch. Columns with a coloured dot, count and rent total; cards with home photo, rent, owner, "whose turn" tag, next step, days in stage, main button and Move. Board/List toggle, person chips (Supervisor), stats, and a "needs chasing" bar (5+ days in a stage, or a missed follow-up; those cards turn red). "Your turn" cards have a green border. Drag a card to the next column or use Move: each move checks the flow rules first, one stage at a time, and locked stages say why. CSS classes start with `.p` (`.pipe`, `.pcol`, `.plcard`, `.pmetrics`…); `.pcard` and `.pstats` belong to other screens.
  - `pricing.ts` (same in both): LSP fee, VAT and maintenance budget maths. Fees are stored BEFORE VAT; VAT (company setting, default Off) is added on top of the fee only; the maintenance budget is 20% of the fee before VAT × 12 (Management Only 10% plan: none). Rent and contractor bills never get LSP VAT.
  - `Money.tsx` (same in both): Fee and budget card, plan price with VAT, landlord maintenance allowance (agreed, used, remaining; separate from the internal budget), Admin **Settings → Charge VAT on LSP fees** (Supervisor prototype only, route `#/settings`; Off/On, VAT number, rate, start date, price preview, change history), and the **Leased by LSP** pieces: Lease From card, Lease tab (terms, responsibilities, signed lease, owner payment schedule with part payments), staff-set maintenance budget, Owner lease payments tab in Rent & Invoices.
  - Leased by LSP: a property with `arrangement: 'Leased'` and `lease`. LSP is the landlord to the occupiers, the owner is shown under Lease From, no management fee, owner lease rent is paid on its own schedule (`leasePays` in the store) whatever the tenant pays. Leased homes are left out of landlord payouts. Example: P15, 6 Rosebery Gardens, leased from Margaret Okafor.
  - Lists have filters (`FilterBar` in `ui.tsx`): search, type and a year. The client wants a year picker only, never a from/to date range. Built into the shared job, certificate, inspection and invoice tables, property and landlord history, tenant documents and rent, contractor documents, payments.
  - `shared.tsx`: flow helpers (approveJob, invoices) and shared modals. `tables.tsx`: shared certificate, inspection, job and invoice tables.
- `src/pages/Switch.tsx` (same file in both portals; `PORTAL` in `data.ts` decides who can do what): **Planned Switch** for landlords who already pay another agent. Board with 8 stages (New enquiry → Contact pending → Assessment → Decision: Ready to plan / Future switch / Needs clarification → Proposal sent → Agreement signed → Onboarding → Activated), lead page (current agent, notice dates marked Confirmed or Estimated, proposal with an optional switching credit for the Director, handover checklist), switching calendar (overdue, 30/60/90 days), closed leads, report (Supervisor). An enquiry moves in with "Move to Planned Switch"; the website Planned Switch form creates one lead (no duplicates). Only an activated switch creates a managed property. Supervisor approves onboarding and creates the landlord; an Office Admin asks for it.
- Plans are 10% (Management Only, no repairs included), 12%, 16% and 20%. Launch area is North London.
- `src/ui.tsx` also has the detail-page blocks: DetailHead, HSteps (horizontal steps), ActionCard ("Next step"), Stat, PageTabs, Timeline, CommsLog (calls/emails/notes with date and time), UploadModal, PhotoPicker.

## Rooms and tenant damage (all four portals)
- **Rooms** (`src/rooms.ts`, `src/pages/Rooms.tsx`, same files in every portal): every property has a **Rooms** tab with a card per room (photo, floor, size, area, condition). Click a room for a side panel with a photo gallery, dimensions (length, width, ceiling, floor area in m² and sq ft), a floor plan drawn to scale and details (flooring, heating, windows, sockets, furniture, condition, notes). Staff can **Add room** (name, type, floor, sizes, details, photos), edit it, add or remove photos and remove the room. Landlord and tenant portals are view only. Demo photos are drawings in `public/images/rooms/`; uploaded photos are kept as data URLs. Shared houses link each bedroom to its lettable room and tenant.
- **Tenant damage** (`src/damage.ts`, `src/pages/Damage.tsx` in the staff portals): a **Damage** tab on the tenant page and a **Tenant damage** tab on managed properties. Report damage → build a quote for the tenant (lines, valid until, preview on LSP paper) → **Quote sent** → tenant agrees or disagrees → **Paid** (bank transfer or card) or **From deposit**; disputes can be changed and resent, resent as they are, or cancelled. Detail page at `#/tenants/<damage id>`. The tenant pays; it never comes from the landlord's budget. The tenant portal shows **Damage charges** in Rent & Payments (agree and pay by card, bank transfer or from the deposit, or disagree); the landlord portal shows it read only on the property Tenancy tab and the tenant page.

## Overseas landlords' tax (NRL) and rooms in the plan
- `src/nrl.ts` + `src/pages/Tax.tsx` (same files in the Supervisor and Office Admin portals). A small shared store (`useNrl`) holds each landlord's tax record (lives abroad, status, HMRC letter, the accountant's monthly figures, history), joint owners' shares per property, HMRC payments, deadlines and the settings.
- Statuses: **UK resident**, **Review pending** (payout blocked), **Tax kept back** (the accountant's figure comes off each payout and is paid to HMRC quarterly), **HMRC approved** (paid in full; blocked until HMRC's letter is on file). `blockOf` says why a payout is blocked: status not decided, HMRC letter missing, or this month's accountant figure missing.
- Seed cases: Margaret Okafor (L1, Lagos, tax kept back, also on the P15 lease rent: £1,200 = £960 + £240), Rachel Evans (L3, Spain, changed to HMRC approved with letter NA041872), Helen Brooks (L5, Dubai, HMRC approved but letter missing → blocked), Simon Wright (L7, Toronto, review pending → blocked), David Hughes (L2, UK, but joint owner Anna Hughes owns 50% of 22 Oak Avenue from Australia → tax on her share).
- Screens: sidebar **Overseas Tax** (`#/tax`: landlords abroad, HMRC payments by quarter, deadlines; `#/tax/<landlord>` owner tax page); landlord list "Lives abroad" filter and chip; landlord page **Overseas tax (NRL)** card (change status / ask the Supervisor, where they live, HMRC letter, accountant's figure) and "Payout blocked" in Needs attention; property overview **Owners and shares**; lease tab **Tax on the lease rent**; Rent & Invoices payouts **Tax kept back** column, **Blocked** status and pop-up; owner lease payments tax column; New landlord form asks "Does this landlord live outside the UK?"; dashboard alerts.
- Supervisor only: decide the status, record HMRC payments, mark deadlines done, **Settings › Overseas landlords' tax** (rate, LSP's HMRC reference, reminder days). Office Admin: records where the landlord lives, uploads letters and figures, and sends **Decide tax status** to the Supervisor (request kind `Tax status`).
- **Rooms in the Property Management Plan** (`PropertyPlan.tsx`): the plan has a Rooms section (photo, floor, size, ceiling, area in m² and sq ft, condition, flooring, heating, windows, sockets, furniture) from the Rooms tab; "No rooms recorded" is listed as a gap.

## Rules the flows follow (from the client's flow chart)
- Only the Supervisor creates landlords. Before creating one, check for duplicates. Plans are 10% (Management Only, no repairs included), 12%, 16% and 20%, with job limits of £150, £200 and £300 for the last three. The login email is sent from Outlook.
- Jobs have three flows (`Jobs.tsx`, helpers `needsLandlord`, `jobLimit`, `ContractorSearch` in `shared.tsx`):
  - **Client homes:** quote → accepted → contractor → work → photo proof → approved → invoice (unchanged).
  - **Managed, under the landlord's job limit:** price the job (assign the contractor with the search box; their hourly rate shows; enter hours and the budget amount). The **Office Admin approves or declines it** and the contractor gets the job straight away (`approveJob(…, 'Office Admin')`). No Supervisor approval. Then work → the contractor uploads photos, their own invoice (`cInvoice`) and any follow-up work (`followReq`) → Office Admin checks and approves (record locks, the contractor's invoice is approved for payment and added to their bills) → invoice to the landlord (covered by the plan, nothing to pay).
  - **Managed, over the job limit:** the system flags it and the only button is **Send to the Supervisor for approval** (status `Waiting approval`). The Supervisor has three buttons (`DecisionButtons` in `src/pages/Decide.tsx`, used on the job page, Approvals and the dashboard):
    1. **Approve · manage under the plan** (`approval: 'Under plan'`): the maintenance budget pays all of it and the contractor gets the job. Same flow as under the limit after that.
    2. **Approve · send to the landlord** (`approval: 'Landlord'`, `covered` = what the plan pays, suggested up to the job limit and what is left in the budget; 0 if the landlord pays it all): the job waits at **Landlord approval** and the Office Admin creates a **quote** for the landlord (not an invoice) showing Total / Covered by your plan / You pay. Once the landlord approves the quote the contractor gets the job. When the work is approved the Office Admin creates the **invoice** (total, covered by plan, balance due). If the landlord says no, the covered amount goes back into the budget.
    3. **Decline**: the budget is not touched.
    Homes leased by LSP have no landlord step (only options 1 and 3).
  - Follow-up work: the Office Admin declines it or, under the limit, approves it; over the limit it goes to the Supervisor. It becomes its own job tagged "Follow-up · from contractor" (`followOf`).
  - Every contractor has a set hourly rate (`rate` in data.ts).
- Approval takes the covered amount off the property's yearly repair budget **once** (`coverOf`, `takeFromBudget` in `shared.tsx`). Alerts go out at 70%, 90% and 100%. Invoices store `coveredAmt` (plan part) and `amount` (what the landlord pays); fully covered invoices have `covered: true`.
- There are two kinds of property:
  - **Managed:** belongs to a landlord; tenants, rent, safety checks and inspections apply.
  - **Unmanaged:** belongs to a letting agent; contractor services only, with a quote and then an invoice. The contractor's cost is visible to staff only.
- Lettings has seven stages: Applied (assign an Office Admin) → Contact (calls/emails logged, then portal login sent) → Screening (KYC uploaded on the portal, verified one by one, more documents can be asked for, profile approved or rejected) → Deposit & referencing (holding deposit, agreement signed, outside referencing) → Supervisor review → Move-in (date and time booked with the inspection) → Moved in (tenant account created). "Not going ahead" requires a reason.
- Tenants are Live, Moving out or Moved out. Move-out: notice → inspection booked → inspection done → deposit returned → moved out.
- Each property has its own yearly repair budget; a landlord's budget is the sum of their properties.
- Letting agents are called Clients. Contractors and Jobs are separate sidebar items.
- Every history line shows the date and time.
- Contractors with an expired certificate are paused and cannot be assigned. Finished jobs need photo proof. Approving finished work locks the record; then the invoice is sent.
- Rent: staff record what arrived in the bank. Part payments carry forward and trigger a reminder email.
- Locked records (inspection reports and finished jobs) can only be unlocked with a reason. Earlier versions are kept.
- Support access is allowed for a set time, can be stopped at any moment, and everything the support team opens is logged.

## Welcome packs (`src/welcome.tsx`, same file as the Supervisor portal)
- Packs are set in **Company Admin › Welcome packs**. The tenant pack goes out at **Moved in**; the landlord pack goes out when the Supervisor creates the landlord. **Welcome pack** card on landlord, tenant and contractor pages and a tab on the client page: Sent → Confirmed, Send a reminder.
