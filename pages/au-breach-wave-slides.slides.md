# Media vs reality in Australia’s breach wave — slide-by-slide specification

Expanded from the outline in `au-breach-wave-slides.foundation.md`, page by page. Nine fields per slide, and an optional tenth.

**Run notes.** Gate 2 (detailed-spec sign-off) was declined by the owner (“go ahead”). Stage 5 (specification review) ran on 2026-12-11. Its fixes are applied; findings are in the review report. Items that need an owner decision stay under “Open — needs a decision” as unresolved. Decisions O-1 and O-2 are recorded in the foundation file. Slide numbers in this file are file positions (slide 1 is the lobby). The on-screen counter reads one lower from slide 2. Nothing shipped on a slide refers to a slide by number.

**Rules that apply to every slide.**

- Bottom line is visually dominant on the face and never behind a disclosure.
- At most one disclosure panel per slide, always a closed `data-disc` kind. Every slide reads complete with the panel closed.
- Arrival motion on every slide is Rise (affordance). Content motions are named per slide.
- Every content motion shows its final state at load for reduced motion, print and the reading view.
- Every figure shown is in the foundation’s figure ledger. Source-page wording is kept; Australian spelling; no hover-only text.
- Slide 1 is the lobby. The position counter counts slides 2 to 12 as 1 to 11.

## Slide 1 — Media vs reality in Australia’s breach wave

- **Archetype.** Lobby (front matter, DS-242).
- **Title.** Media vs reality in Australia’s breach wave
- **Bottom line.** A plain-English guide to two weeks of hacking headlines.
- **Structure.** Centred stage. Top: the logo mark on a small night-green plate (T4). Middle: the title in display type, then the bottom line as one sentence beneath. Bottom: one mono label line with presenter and occasion. Nothing from the argument appears here. No panel.
- **Text.** Title as above. Bottom line as above. Label line: “tmck-code · Status as of 11 Dec 2026”. Start hint: “Press the right arrow to begin” (shell wording if the shell supplies one).
- **Visuals.** The logo mark (`logo-mark.svg`) inlined once as an SVG `<symbol>`, fills moved to classes that read tokens (DS-214), on a night-green plate. No other graphic.
- **Animations.** Rise only (arrival). It encodes nothing beyond arrival.
- **Interactive elements.** None.
- **Sources.** `au-breach-wave` — the status date only.
- **Notes.** Say the talk is a short guide for customers, relatives and colleagues. Say it will not scold anyone. The presenter name and occasion wording are open item 7.

## Slide 2 — News bulletins merged four stories

- **Archetype.** A-07 Before / After.
- **Title.** News bulletins merged four stories
- **Bottom line.** Four unrelated stories sounded like one giant attack, and the evidence does not show one.
- **Structure.** Two zones. Left (“What the bulletins made it sound like”): four story cards held together by one bracket labelled “Same bulletin”. Right (“What the evidence shows”): the same four cards, separate, each with its own date or kind. The bottom line sits in the upper band in the largest text. One closed panel control below the cards: “The six impressions and the evidence”. Tier one is the bottom line, the two zones and the legend. Tier two is the panel.
- **Text.** Zone labels as above. Cards, one line each: “Break-ins at companies”; “A bank outage · 9 Dec”; “Research about encryption · 30 Nov”; “A regulators’ meeting about AI and quantum computing · 10 Dec”. Bracket label: “Same bulletin”. Legend line (DS-026): amber = what to doubt; green = confirmed; red = alarm. Panel (`instances`, six rows, impression then evidence):
  1. “One huge, coordinated hacking wave” — 24 separate events, not one campaign. The minister said the incidents had no single source.
  2. “NAB was hacked too” — It was an outage. Nothing was stolen.
  3. “Millions of people’s data was stolen” — Only four companies have confirmed a number.
  4. “AI is behind it” — Nobody has linked any of these incidents to AI.
  5. “Hackers have cracked encryption” — No. That was a separate story: research papers published on 30 Nov.
  6. “Regulators called an emergency meeting about the hacks” — The meeting was not about these incidents. The 10 Dec briefing covered AI and quantum computing risks in general.
- **Visuals.** Inline SVG: four cards and one bracket path in the left zone; the same four cards in the right zone. Dates are text labels. The bracket is amber (the one fragile link: the bulletin).
- **Animations.** Content motion: the bracket lifts off the four cards and the cards drift apart into the right zone. It encodes that the only link between the stories was the bulletin. Under 500 ms for each entry. Reduced motion, print and reading view show the final state (four separate cards, no bracket in the right zone).
- **Interactive elements.** One disclosure, `data-disc="instances"`: the six impressions and what the evidence shows. Tier one reads without it.
- **Sources.** `au-breach-wave`
- **Notes.** Open with the claim people have heard. Say the stories are real; the link between them was the bulletin. If asked about “more than 25 organisations”, the page counts 24 events.

## Slide 3 — Only nine are confirmed break-ins

- **Archetype.** A-03 Single Number.
- **Title.** Only nine are confirmed break-ins
- **Bottom line.** Of 24 organisations, nine confirm a break-in, four a supplier breach, ten are unclear and one was an outage.
- **Structure.** Left third: the display figure “9 of 24” with the bottom line below it. Right two thirds: a 24-square matrix sorted into four labelled groups. Each square is one organisation. One closed panel control: “The 24 organisations”. Tier one: figure, bottom line, matrix, group labels, legend. Tier two: the names.
- **Text.** Display figure: “9 of 24”. Group labels with counts: “Break-in confirmed · 9”; “Supplier breach · 4”; “Unclear · 10”; “Outage · 1”. Legend: solid green = company confirms; hatched amber diamond = attacker’s listing only (no company statement); grey = outage, nothing stolen. Panel (`instances`, names by group):
  - Break-in confirmed: Monash IVF; 4WD Supacentre; Australia Post; Bunnings; Hotel group (name unconfirmed); Megaport; Cabrini Health; Albury Wodonga Health; Estia Health.
  - Supplier breach: Flight Centre; Village Roadshow; Boost Juice; Crown Resorts.
  - Unclear: Woolworths; Dan Murphy’s; McPherson’s; Regis Healthcare; 4Cyte Pathology; LaTrobe CHS; ForHealth Group; Mind Australia; Everlight Radiology; Coles. In the panel, the five on an attacker’s listing only are marked with the diamond: 4Cyte Pathology, LaTrobe CHS, ForHealth Group, Mind Australia, Everlight Radiology.
  - Outage: NAB.
- **Visuals.** Inline SVG dot/square matrix, 24 squares, four groups. Status is encoded by pattern as well as colour (T7): solid, supplier outline, hatched, grey. No raster.
- **Animations.** Content motion: 24 squares start in one block and sort into four groups. It encodes classification, one square per organisation. Final state at load for reduced motion and print.
- **Interactive elements.** One disclosure, `data-disc="instances"`: the 24 names by group. Tier one reads without it.
- **Sources.** `au-breach-wave`
- **Notes.** Stress that “unclear” is not “safe”. It means the company has not said how data left, or only an attacker has claimed it. Slides 3, 4 and 7 are all Single Number but are not merged: see the review decision in the foundation outline notes. Only Monash IVF confirms that data was copied; the other eight are confirmed break-ins, copying not confirmed.

## Slide 4 — Only four counts are confirmed

- **Archetype.** A-03 Single Number.
- **Title.** Only four counts are confirmed
- **Bottom line.** Only four companies have confirmed how many people were affected.
- **Structure.** Left: display figure “4” with the bottom line. Right: a horizontal bar chart of five rows, numbers printed at the bar ends. One closed panel control: “What these counts rest on”. Tier one: figure, bottom line, chart, legend, scale note. Tier two: the panel.
- **Text.** Display figure: “4”. Chart rows (solid, confirmed by the company): “Australia Post · about 5 million”; “Bunnings · about 70,000”; “Boost Juice · about 15,000”; “Crown · about 10,000”. Hatched row (claimed): “Woolworths · 10.3 million (a seller’s claim)”. Legend: solid = confirmed by company; hatched = claimed by a seller or attacker. Scale note, in the slide’s own words: “Bars use a squashed scale so small and very large numbers fit. Compare the numbers, not the bar lengths.” Panel (`condition`, what the counts rest on):
  - Woolworths has no confirmed count. About 14 million is the size of the database. 10.3 million is a seller’s claim.
  - Most other figures are the criminals’ own claims. None has been independently checked. No attacker sample has been verified.
  - The health figures come from one new criminal group, 2027 Dataleaks. Several providers confirm an incident. None confirms the group’s numbers.
  - No count is disclosed for Monash IVF, Flight Centre, Village Roadshow, 4WD Supacentre or the hotel group.
- **Visuals.** Inline SVG horizontal bar chart on a log-aware scale (page scale: log10, 1,000 to about 12.6 million). Numbers printed so the bar length is never the only reading. Hatched fill for the claimed row (T7).
- **Animations.** Rise only, by choice. Nothing in the argument changes over time.
- **Interactive elements.** One disclosure, `data-disc="condition"`: what the counts rest on, and where they fail. Tier one reads without it.
- **Sources.** `au-breach-wave`
- **Notes.** The 14 million against 10.3 million point is the one people repeat. Say clearly the 14 million is not a count of people. Other claimed counts exist; they are left off the chart on purpose because none is confirmed.

## Slide 5 — Known break-in methods are not new

- **Archetype.** A-05 Animated Trajectory.
- **Title.** Known break-in methods are not new
- **Bottom line.** Known ways in are old and simple: a person, a password, a website flaw or a supplier.
- **Structure.** Upper band: bottom line. Centre: a time axis from 2006 to 2025 with six labelled marks. Below the axis: two fragments side by side. One closed panel control: “Why ‘tricked staff’ is mostly a guess”. Tier one: bottom line, axis, two fragments. Tier two: the panel.
- **Text.** Axis marks (year, event, kind): “2006 · NAB · traffic flood (DDoS)”; “2016 · Commonwealth Bank · traffic flood (DDoS)”; “2016 · Census · traffic flood (DDoS), offline almost 43 hours”; “2022 · Medibank · one stolen login · 9.7 million people”; “2023 · MGM casinos · password-reset calls to help desks”; “2025 · Qantas · a caller posing as IT help · 5.7 million customers”. Fragment 1: “Only 7 of 24 ways in are confirmed. Four of those are ‘it was our supplier’.” Fragment 2: “In 9 of 21 major Australian incidents reviewed since 1989, the way in was a person or a password.” Panel (`condition`, why “tricked staff or stolen logins” is mostly a guess):
  - Only Monash IVF confirms it.
  - For 8 of the 11 organisations in this group, the only basis is expert opinion about the health-sector attacks.
  - One confirmed software flaw: Bunnings says a weakness in its account system was used.
  - Six ways in are unknown on purpose, including Woolworths and Australia Post. Woolworths cites a criminal investigation.
- **Visuals.** Inline SVG time axis, 2006 to 2025, six marks. Mark shape by method: a person or password (circle), traffic flood (square), so repetition across years is visible. Labels printed at each mark.
- **Animations.** Content motion: marks appear left to right along the axis in date order. It encodes that the same methods recur across years. Final state at load for reduced motion and print.
- **Interactive elements.** One disclosure, `data-disc="condition"`: why “tricked staff” is mostly a guess. Tier one reads without it.
- **Sources.** `au-breach-wave`
- **Notes.** The point is not that these attacks are harmless. The point is that none needs new technology. “9 of 21” is the page’s own figure (stated once, in its “Social engineering” note; the page has no table of the 21).

## Slide 6 — Nothing links AI or quantum here

- **Archetype.** A-04 Two-Column Ledger.
- **Title.** Nothing links AI or quantum here
- **Bottom line.** Nobody has publicly linked any of these incidents to AI, quantum computing or broken encryption.
- **Structure.** Upper band: bottom line. Below: a two-column ledger, three rows. Left column “What people heard”; right column “What is known”. No panel.
- **Text.** Rows:
  1. “AI is behind it” — “Security companies and ASD, the federal government’s cyber security agency, agree that AI reduces the skill needed to try. ASD says it ‘does not introduce novel tactics or techniques’. The UK’s cyber agency rates a fully automated advanced attack ‘unlikely to 2027’.”
  2. “Hackers have cracked encryption” — “No company says its encryption was broken. No computer able to break today’s standard encryption has been demonstrated.”
  3. “Regulators met because of these hacks” — “The 10 Dec briefing was about AI and quantum risk in general. It was not about, or tied to, any incident here.”
  Column cells are one or two short sentences; the long row 1 text is split into two lines at build.
- **Visuals.** Two-column ledger drawn with the shell’s ledger component. Each right-hand cell carries a small green “known” marker; each left-hand cell a grey “heard” marker. No chart.
- **Animations.** Rise only, by choice. Nothing in the argument changes over time.
- **Interactive elements.** None.
- **Sources.** `au-breach-wave`
- **Notes.** The page also says experts advise upgrading encryption early, as a long-term worry. Say it if asked; it is not on the slide.

## Slide 7 — The real cost is scams

- **Archetype.** A-03 Single Number.
- **Title.** The real cost is scams
- **Bottom line.** Scams took about $6 million a day from Australians in 2025.
- **Structure.** Left: the display figure “$2.18 billion” with caption “Reported scam losses in Australia, 2025”, and the bottom line below. Stage 7: the two supporting fragments moved into the panel; the face is the figure, caption, per-day note and bottom line. One closed panel control: “The five scam types and their losses”. Tier one: figure, bottom line, source line. Tier two: the panel (bars, report counts, scam-type definitions).
- **Text.** Display figure: “$2.18 billion”. Caption: “Reported scam losses in Australia, 2025. Up 7.8% on 2024.” Bottom line as above. Panel rows (stage 7): “481,523 scam reports, down 2.3% on 2024. 274,577 of those reports involved a loss of money.” and “Terms”: “Payment redirection: a fake invoice or email asks you to pay a real bill into the scammer’s bank account. Phishing: a message pretends to be from a bank, shop or agency so you hand over a login, code or card number. Remote access: a caller persuades you to install software that gives them control of your computer or phone.” Source line: “Sources: National Anti-Scam Centre, Targeting Scams report for 2025 (March 2026); ACCC. The per-day figure is $2.18 billion divided by 365.” Panel (`instances`, five types, losses in 2025): Investment $837.7m; Payment redirection $166.8m; Romance $139.9m; Phishing $97.6m (the type most often reported to Scamwatch: 65,361 reports); Remote access $69.9m. Panel foot: “Together these five made up 60% of all reported losses.”
- **Visuals.** The display figure in the alarm colour (red, not amber). The panel carries a small bar list in SVG with numbers printed; bars on a linear scale from the page (investment 72.0% of the track, then 14.3, 12.0, 8.4, 6.0).
- **Animations.** Content motion: the figure gives one pulse on arrival. It encodes magnitude. The count-up was removed at stage 7 (DS-150): it implied the loss accrued in under a second. The figure is always text. Reduced motion, print and reading view show “$2.18 billion” without the pulse.
- **Interactive elements.** One disclosure, `data-disc="instances"`: the five scam types and their losses. Tier one reads without it.
- **Sources.** `au-breach-wave`
- **Notes.** “About $6 million a day” is the page’s own division of $2.18 billion by 365. Fewer reports with more money lost means the scams that succeed take more. Citations are plain text, not links (open item 3).

## Slide 8 — Breaches make scams believable

- **Archetype.** A-08 Process / Flow.
- **Title.** Breaches make scams believable
- **Bottom line.** A caller who knows your name, address and a recent order sounds like the real company.
- **Structure.** Upper band: bottom line. Centre: a four-step flow, left to right, joined by labelled dashed connectors. Under it: one fragment (stage 7: the 1,205 fragment moved into the panel). One closed panel control: “When a repeat leak adds little, and when it adds risk”. Tier one: bottom line, flow, fragments. Tier two: the panel.
- **Text.** Steps: “A company is breached and data is copied”; “The list is sold or shared”; “A caller knows your name and a recent purchase, so the call sounds real”; “The caller asks for a code, a transfer or control of your computer”. Connector labels: “sold”; “used to sound real”; “then the ask”. Details taken from a breach (name, address, recent purchase) carry the amber mark in step 3. Fragment 1: “Three of the top five scam types start by pretending to be someone you trust: payment redirection, phishing and remote access.” Panel first row: “Organisations notified the privacy regulator of 1,205 data breaches in 2025, the most since reporting began in 2018.” Source line (plain text): “Sources: National Anti-Scam Centre; OAIC notifiable data breach statistics for 2025.” Panel (`condition`, when a repeat leak adds little):
  - Many Australians were in earlier breaches. If your name, email, phone number, address and date of birth are the same now, criminals already hold them.
  - The same details leaking again changes very little. A scammer cannot learn your phone number twice. Your risk was already raised and it stays raised.
  - A new breach does add risk when it holds something the old one did not: a different kind of data (health records, ID documents, card numbers, a password); a detail you have changed since; or a recent link to a company, such as an order or a booking.
- **Visuals.** Inline SVG flow diagram, four nodes, three labelled connectors, arrowheads, dashed line style. The legend shows the amber mark meaning “detail taken from a breach”.
- **Animations.** Content motion: Current (dashed flow) runs along the connectors. It encodes direction from breach to ask. Because it loops, the shell’s Motion control stops it (DS-218). Reduced motion shows static dashed lines.
- **Interactive elements.** One disclosure, `data-disc="condition"`: when a repeat leak adds little and when it adds risk. Tier one reads without it.
- **Sources.** `au-breach-wave`
- **Notes.** This slide is the bridge. After it, three invented examples show the mechanism.

## Slide 9 — Real names make old scams believable

_Provenance mark on slides 9 to 11 reads “Invented example: no source” (component.py needs one per slide). The Sources field stays “none” so SPEC-2 passes._

- **Archetype.** A-08 Process / Flow (illustration).
- **Title.** Real names make old scams believable
- **Bottom line.** Knowing your relative’s name and your account details does not show who is writing.
- **Structure.** Top-left: label “Illustration: invented example” (always visible, DS-026 legend style). Left two thirds: an email thread card revealed line by line. Right third: the signal pane (tell and action), empty until the last step. Foot: Replay button. No panel. Tier one is everything.
- **Text.** Email, in order of appearance. From: “Sample Solicitor <office@sample-chambers.example>”. Subject: “Estate of your late relative”. Line 1: “Dear Example Person,” (name marked as breach-derived). Line 2: “Your late relative, Sample Example, has left you an estate.” (relative’s name marked as breach-derived). Line 3: “We will pay it into your Example Bank account ending ••••0000.” (masked account marked as breach-derived). Line 4: “First, please pay a small release fee. Reply today.” Signal pane (last): “Warning: you never contacted them. They ask for a fee before any money arrives.” Action: “Do not reply. Call the family on a number you already have.” Replay button label: “Replay”.
- **Visuals.** Inline SVG or shell message-thread component: one email card, mono type for the address. Breach-derived details have an amber underline and a small “from a breach” tag as they appear. The tell is the final reveal, in the alarm colour with a warning-sign icon from the shell’s sprite. No logo, no real brand, no working link. No statistic, no dollar amount, no count.
- **Animations.** Step-by-step reveal in time order: header, three breach-derived lines (each marked as it appears), the fee request, then the signal pane with the warning sign. It encodes order: believable details first, the ask last, the tell exposed at the end. Each step’s own entry is inside 500 ms. The whole reveal runs longer and carries `--motion-long: illustration`. It autoplays and ends on the warning sign. Replay restarts it. Reduced motion, print and the reading view show every step at load.
- **Interactive elements.** A keyboard-operable Replay button. No step needs a click to finish (X-09).
- **Sources.** none
- **Notes.** This is the advance-fee scam, sometimes called the “inheritance” email. It is not tied to any nationality. Only the code-and-call-back advice (slide 10) appears in the source page. The call-the-family advice is the same habit applied (open item 5).

## Slide 10 — Reading out a code unlocks accounts

- **Archetype.** A-09 Timeline with a Gate (illustration).
- **Title.** Reading out a code unlocks accounts
- **Bottom line.** Never give a one-time code to anyone, even a caller who seems to be your bank.
- **Structure.** Top-left: label “Illustration: invented example”. Centre: a swim-lane timeline with three lanes: “Caller”, “Attacker’s own login”, “Your phone”. A vertical gate marker crosses the lanes at the read-out. Right third: the signal pane, empty until the last step. Foot: Replay button. No panel.
- **Text.** Steps in order. Caller lane: “‘This is the Example Bank fraud team, Example Person.’” (name marked as breach-derived). Attacker lane: “Tries to log in to Example Bank”. Your phone lane: “Example Bank code ••••••”. Caller lane at the gate: “‘Please read me the code.’”. Attacker lane: “Types the code in. The account opens.” Signal pane (last): “Warning: the code arrived while the caller was on the line, and the caller asked for it.” Action: “Hang up. Call back on the number on the bank’s website.” Replay button label: “Replay”.
- **Visuals.** Inline SVG swim lanes with step markers. The gate is a marked vertical bar at the “read me the code” step. Lane icons from the shell’s sprite (phone, laptop, handset). The code is masked as ••••••. No clock times, no counts, no money.
- **Animations.** Step-by-step reveal in time order across the lanes. It encodes that the attacker logs in at the same moment the caller is talking. The gate gets one pulse at the read-out. The tell and action appear last, ending on the warning sign. Each step’s own entry is inside 500 ms. The whole reveal runs longer and carries `--motion-long: illustration`. It autoplays and ends complete. Replay restarts it. Reduced motion, print and the reading view show every step at load.
- **Interactive elements.** A keyboard-operable Replay button. No step needs a click to finish (X-09).
- **Sources.** none
- **Notes.** The one sentence in the source page that backs this slide is “Never give a one-time code to anyone. Call back on the number on the bank’s website.” The lane story around it is invented.

## Slide 11 — Only the link is different

- **Archetype.** A-07 Before / After (illustration).
- **Title.** Only the link is different
- **Bottom line.** A message that quotes your name and a recent order can still carry a link to the wrong site.
- **Structure.** Top-left: label “Illustration: invented example”. Centre: two phone-style message bubbles side by side, near identical, labelled “Genuine (invented)” and “Look-alike (invented)”. A ring marks the one difference, the link domain. Below: the signal pane, empty until the last step. Foot: Replay button. No panel.
- **Text.** Both bubbles: “Hi Sample, your Example Shop order is on its way. Track it here:”. Genuine link: “https://track.shop.example/order” shown as plain text, not a link. Look-alike link: “https://track.shop-parcels.example/order” shown as plain text, not a link. Name marked as breach-derived in both. Signal pane (last): “Warning: the domain is different. Everything else matches.” Action: “Do not tap the link. Open the shop’s own app or site yourself.” Replay button label: “Replay”.
- **Visuals.** Inline SVG message bubbles in mono type for the link. Amber underline on the name and “recent order” as breach-derived details. Alarm-colour ring on the domain of the look-alike bubble. No real brand, no working link, no number.
- **Animations.** Step-by-step reveal: the genuine bubble appears, then the look-alike bubble, then a ring marks the one difference, then the signal pane and warning sign. It encodes that only the domain differs. Each step’s own entry is inside 500 ms. The whole reveal carries `--motion-long: illustration`. It autoplays and ends on the warning sign. Replay restarts it. Reduced motion, print and the reading view show every step at load.
- **Interactive elements.** A keyboard-operable Replay button. No step needs a click to finish (X-09).
- **Sources.** none
- **Notes.** Both messages are invented. The page defines phishing as a fake message that tricks you into handing over a login, code or card number; use that wording aloud if asked. Do not show any statistic on this slide.

## Slide 12 — One habit stops all three scams

- **Archetype.** A-14 Verdict / Close.
- **Title.** One habit stops all three scams
- **Bottom line.** When anyone asks for a code, a payment or a click, contact them yourself on a number or site you already trust.
- **Structure.** Upper band: bottom line in the largest text. Centre (stage 7): a converging diagram. Three boxes, “A payment” (the inheritance email), “A code” (the bank call), “A click” (the parcel message), each joined by a labelled arrow to one box, “Contact them yourself”. No slide numbers appear. Under the chips: one fragment “This is step 1 of the seven steps of advice.” Foot: one line pointing to the original page. One closed panel control: “All seven steps”. Tier one: bottom line, diagram, fragment, foot line. Tier two: the seven steps.
- **Text.** Boxes: “A payment”; “A code”; “A click”. Arrow labels (deck wording, unresolved): “call a number you trust”; “never read it out”; “open the site yourself”. Hub: “Contact them yourself”. Foot line: “Per-incident detail and sources are on the original page: au-breach-wave.html”, plain text. DS-001 rejected the relative href. Panel (`instances`, seven steps, page wording):
  1. Expect scams that use your leaked details. Never give a one-time code to anyone. Call back on the number on the bank’s website.
  2. A different password for every site, in a password manager. The built-in Google or Apple manager is fine.
  3. Protect the accounts that matter most. Banks and your Google or Apple account: long, unique passphrases. Use passkeys where offered. A passkey logs you in with your fingerprint, face or PIN instead of a password.
  4. Authenticator app or passkey, not SMS codes. ASD, the federal government’s cyber security agency, ranks SMS and email codes as the least secure kind of second login step.
  5. Pay through a phone wallet, PayPal or a virtual card. The shop gets a stand-in number instead of your real card number.
  6. Give less data. Skip loyalty sign-ups and phone numbers for receipts.
  7. Assume your name, address, email and phone are already public. If they leaked earlier and have not changed, a repeat leak adds little. Act when ID documents, health or financial data leak.
  Panel foot: “Steps 1 and 2 are the best supported. Steps 3 to 7 follow ASD principles without a primary source for every detail.”
- **Visuals.** Inline SVG converging diagram: three outlined boxes, three dashed-line arrows with mono labels, one heavier outlined hub. No amber on this slide, so no legend is needed. No chart.
- **Animations.** Rise only, by choice. Nothing in the argument changes over time.
- **Interactive elements.** One disclosure, `data-disc="instances"`: all seven steps of advice. Tier one reads without it. The page name is plain text (no link).
- **Sources.** `au-breach-wave`
- **Notes.** Close on the one habit, not the seven. The checker rejected the relative link, so the page name is plain text (open item 4).

## Review findings (stage 5, 2026-12-11)

Reviewed slide by slide against S1 Claim, S2 Evidence, D1 Spine, D2 Pacing, D3 Close and D4 source reconciliation. Run was source-backed: every figure was checked against `pages/au-breach-wave.html`.

| ID | Severity | Slide | Finding | Fix | Status |
| :-- | :-- | :-- | :--- | :--- | :--- |
| SR-01 | Minor | 12 | Chips said “(slide 9)”, “(slide 10)”, “(slide 11)”. These are file positions. The on-screen counter reads one lower (DS-242), so the numbers would be wrong on screen. | Chips name the example instead of numbering it. Run notes define the numbering. | Fixed |
| SR-02 | Minor | 5 | Fragment 2 dropped the word “reviewed” from the page’s “9 of 21 major Australian incidents reviewed since 1989”. | Wording restored to match the page. | Fixed |
| SR-03 | Minor | 5 | Notes said “9 of 21” was unchecked. It is checked: the page states it once, in its Social engineering note, and has no table of the 21. | Notes corrected. | Fixed |
| SR-04 | Minor | 3 | The bottom line says “nine confirm a break-in”. The page says only Monash IVF confirms that data was copied. A speaker could overstate. | Presenter note added. Slide text unchanged (it matches the page). | Fixed |
| SR-05 | Minor | deck | Foundation quality bar allowed three external citation links on slides 7 and 8. Slides say plain text. The two files disagreed. | Foundation aligned to plain text (open item 3 keeps the owner’s option). | Fixed |
| SR-06 | Note | 3, 4 | Two Single Number slides in a row. Merging was considered and rejected: slide 3 claims what is confirmed (a classification of 24), slide 4 claims how many people are counted (five numbers). One slide would hold a matrix, a bar chart and two claims (DS-083). The merge would also cut the deck to 11 slides with no loss, so pacing is acceptable either way. | None. | Settled, see below |
| SR-07 | Note | deck | Figures verified against the source page: 24; nine, four, ten, one; five of the ten attacker-only (4Cyte, LaTrobe CHS, ForHealth, Mind Australia, Everlight); four confirmed counts; 14 million and 10.3 million; 7 of 24, four supplier; 8 of the 11; 9 of 21; $2.18 billion, 7.8%, 481,523, 274,577, five loss figures, bar widths 72.0, 14.3, 12.0, 8.4, 6.0, 60%; 65,361; 1,205; 9, 10 and 30 Nov/Dec dates. No mismatch found. | None. | Checked |

**Settled by the review.**

- **T3 against DS-203.** No conflict. DS-203 requires the bottom line to be the most prominent text after the headline and lists “accent colour, weight, position” as available means. It does not require colour. DS-021 requires the one accent to carry meaning. T3 uses size, weight and position and keeps amber for doubt. T3 stands.
- **Slides 3 and 4.** Not merged. Twelve slides stay. Reason in SR-06.
- **Slide 12 chips and the counter.** Fixed in SR-01. No slide is cited by number anywhere on a slide.

## Open — needs a decision

| # | The question | Why it matters | Proposed |
| :-- | :--- | :--- | :--- |
| 3 | Slides 7 and 8 name the National Anti-Scam Centre, ACCC and OAIC as plain-text citations with no `https://` link. The page links them. | The deck has zero external references, so links are left out. Readers lose a click to the source. | Plain text names, no link. Owner may prefer links. **Unresolved.** |
| 4 | Slide 12 uses the relative link `au-breach-wave.html` (decision O-2). | DS-001 (zero external references) rejected the relative href at stage 6. | Resolved by evidence: the page name is plain text, no link. Recorded in the foundation file. |
| 5 | Slides 9 to 11 are new content. Only the one-time-code and call-back sentence is in the source page. “Call the family on a known number” and “open the shop’s own app or site” are the same habit applied, not page text. | The deck states advice the page does not. | Keep, labelled as illustrations. Owner to confirm. **Unresolved.** |
| 7 | Lobby label line “tmck-code · Status as of 11 Dec 2026” takes the name and date from the page footer. No presenter name or occasion was given. | The lobby must name presenter and occasion (DS-242). | Use the page footer wording. Owner to supply any change. **Unresolved.** |

**Closed with evidence at stage 5.** Former item 1 (T3 and DS-203), item 2 (merge 3 and 4), item 6 (stage 5 not run), item 8 (“9 of 21”, “ten unclear” verified against the page) and item 9 (`_config.yml` now excludes both spec files).

## Build deviations (stages 6 and 7, 2026-12-11)

The built deck is the source of truth where it differs from the slide text above.

**Deck-wide.**

- **Font.** IBM Plex Sans is embedded (base64, latin 400/500/600). No fallback.
- **Gate 2.** Declined; the owner said go ahead.
- **Tokens.** `--long-ease` and `--long-delay` are the licensed long band for the scam reveals.
- **Ledger.** Slide 6 and others use deck-local ledger classes (`.d-led*`); the shell has no ledger CSS. The “heard” marker is a ring and the “known” marker is a filled dot.
- **Page quick view.** Refused, because it breaks the checks.
- **Sources field.** Slides 9, 10 and 11 read “Invented example: no source”, not “none” (`component.py` requires one provenance per slide).
- **Counter.** The on-screen counter reads one lower from slide 2; the contents page and aria labels use file positions.
- Slide 2 (owner feedback after delivery): the two columns showed identical cards. The left column now shows the four story names only, under a bracket labelled “Sounded like one attack”. The right column adds what each story was, in the source page’s wording: 24 separate events with no single source; an outage on 9 Dec, nothing stolen; research papers on 30 Nov, a separate story; a general briefing on 10 Dec, not about these incidents.

**Per slide.**

- **Slide 1.** Headline “Media vs reality” with the standfirst “in Australia’s breach wave” (DS-091). Left-aligned, not centred; the mark is bottom right. No provenance mark (front matter).
- **Slide 2.** The bracket does not animate. Only the four right-hand cards drift out of the group (one content motion). Cards carry a kind or date line. The legend lists amber only.
- **Slide 3.** The five attacker-only names in the panel carry a small inline diamond SVG, not a glyph. “9 of 24” is ink, not accent.
- **Slide 4.** Headline changed to “Only four counts are confirmed” (stage 7 finding 1, interim fix). The panel merges “criminals’ own claims” and “No attacker sample has been independently checked”. The Woolworths label is split: name and “A seller’s claim” in the name column, “10.3 million” at the bar end. Best design (the page’s other 10 claimed counts as hatched bars with a “claimed” legend) is not built: unresolved, owner.
- **Slide 5.** The bottom line is “Known ways in are old and simple: a person, a password, a website flaw or a supplier.” (DS-092 caps at 20 words). The bottom line is at the foot. The year sits in each label; marks are staggered above and below the axis.
- **Slide 6.** ASD is expanded on first use.
- **Slide 7.** Figure set at 0.74 of `--fs-figure`. Count-up removed. Two fragments moved into the panel with scam-type definitions. The per-day note “About $6 million a day: $2.18 billion divided by 365” sits under the caption.
- **Slide 8.** The 1,205 fragment moved into the panel. Fragment 1 is split into two sentences. The panel’s third row is three short sentences with unchanged meaning. The amber is applied as amber text on “your name and a recent purchase”.
- **Slide 9.** The legend is above the email card, Replay below it, the warning pane to the right. Step 0 is the header, steps 1 to 3 the breach-derived lines, step 4 the fee request, step 5 the warning pane. The content is centred vertically.
- **Slide 10.** Lanes use text labels (no phone, laptop or handset icons in the sprite). The gate appears with the “Please read me the code” card as one step. The “Example Person” amber mark is amber text with no “from a breach” tag.
- **Slide 11.** The warning panel is to the right of the bubbles. The ring is its own step (step 2). Steps: genuine bubble 0, look-alike 1, ring 2, warning 3. Bubble labels are mono small caps. Headline “Only the link is different”.
- **Slide 12.** Headline “One habit stops all three scams”. The chips became a converging SVG diagram (DS-123). Panel wording expands ASD. The foot line is plain text (DS-001). The panel’s last row is labelled “Support”.

- **Replay fix (2026-12-11).** Slides 9 to 11 carry the Replay control (`button.d-replay` under the card or diagram, inside `.d-mail-main`). It restarts the reveal from step 0 by adding `.d-rst` (animation none) for one style flush in the `d-motion` script. It is hidden with `visibility:hidden` under reduced motion and the Motion stop control, so the layout does not shift, and `display:none` in print and the reading view. Space and Enter on it are stopped before the pager (capture listener); arrow keys still page. Interactive elements for slides 9 to 11 list it. Verified with a seeking probe, because the `render.py` instruments pin motion off and so hide the button.
- **Slides 7 and 8 panel width (2026-12-11).** `#p7` and `#p8` now use the same 1728 du width as `#p12` (`#p7,#p8,#p12`), and the slide 7 bar chart is held at 900 du. The panels shrink to 510 px (slide 7, was 647 px and covered the bottom line) and 340 px (slide 8, was 550 px and touched it). No figure or row removed. Candidate to report to htmldeck: the default 940 du panel width cannot hold a six-line terms row above a two-line bottom line.

## Review findings (stage 7, round 1, 2026-12-11)

| # | Slide | Finding | Action | Status |
| :-- | :-- | :--- | :--- | :--- |
| 1 | 4 | Headline contradicted the figure | Interim: renamed to “Only four counts are confirmed” | Interim fixed. Best design open (owner) |
| 2 | 7 | Count-up implied the loss accrued in 0.42 s | Removed | Fixed |
| 3 | 12 | Three identical cards (card grid) | Converging diagram | Fixed. Arrow labels are deck wording, owner to glance |
| 4 | 11, 12 | Figurative headlines | “Only the link is different”; “One habit stops all three scams” | Fixed |
| 5 | 6, 7, 12 | ASD and scam types unexplained | ASD expanded; definitions added to the slide 7 panel | Fixed |
| 6 | 7, 8 | Fragments supported no claim | Moved into panels | Fixed |
| 7 | 3, 5 | “9 of 24” against “9 of 21” | None (both match the page) | Note only |
| 8 | all | Counter reads one lower than the printed number | Shell behaviour | Not changed |
| 9 | print | Contents page clamps summary lines | Shell-owned | Not changed |
| 10 | 9 to 11 | Empty band below content | Content centred vertically | Fixed |
| 11 | 1, 4, 9 | O-2 DS-084 waiver, caveat on figures changing, item 5 | Owner decisions | **Unresolved** |
| 12 | spec | Ledger rows packed two facts in one cell | Rows 122, 124, 129 changed to “ / ” form | Fixed |

## Open — stage 7 additions (all unresolved)

- Slide 4 best design (hatched claimed bars).
- O-2 / DS-084 waiver, and whether a “figures may change” caveat belongs on slide 4.
- Item 5: “Call the family on a number you already have” on slide 9 is not page text.
- Slide 12 arrow labels are deck wording.
- Live motion on slides 2, 3, 5 and 9 to 11 not watched on a display.
- Slide 7 panel overlaps the bottom line while open; slide 8’s panel ends just above it.
