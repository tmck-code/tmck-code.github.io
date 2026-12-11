# Media vs reality in Australia’s breach wave — slide deck

**Governing idea.** The danger from Australia’s December 2026 breach wave is not one giant AI-driven attack but ordinary scams that use leaked details to sound genuine, and one habit (contact them yourself, on a number or site you already trust) defeats all of them.

**Audience and occasion.** Non-specialist adults (customers of the named companies, relatives, colleagues) in a short talk or a self-paced read. Afterwards each person should ignore the “one huge hacking wave” story, recognise three scam scripts, and apply one habit: verify through a channel they already trust.

## Requirements (stage 2, filled in, not asked)

- **Role.** A calm, plain-English explainer who has read the evidence and corrects the media impression without scolding anyone (DS-099: respectful, positive, professional).
- **Context.** This deck is a slide version of the existing web page `pages/au-breach-wave.html` (status as of 2026-12-11), which reviews 24 Australian incidents and compares news coverage with company-confirmed facts. The owner asked for animations, three worked scam examples (new illustrative content), and the page’s own visual style with tweaks allowed where they look better.
- **Goal.** Leave the audience able to tell a real breach story from a headline blend, and able to stop the three most likely follow-on scams.
- **Requirements.** After the deck the audience believes: (1) these were separate events, mostly low-tech, with few confirmed numbers; (2) nothing links them to AI or quantum computing; (3) scams are the real loss ($2.18 billion in 2025); (4) a leaked detail makes a lie believable, and it does not prove who is contacting you. They do: never give a one-time code, and call back on a number or site they already trust.
- **Format.** Single-file HTML, 12 sections (1 lobby plus 11 argument slides), portable, respectful, positive, professional. Every statistic comes from the source page.
- **Resources.** `pages/au-breach-wave.html` (content and brand), `assets/css/tokens/*.css` (site tokens), `pages/au-breach-wave/assets/logo-mark.svg` (mark). The three scam examples are authored for this deck and labelled as illustrations; they carry no statistics.

## Narrative spine

The page’s own order is kept for the first half: the headlines blended four stories (slide 2), so look at what is actually confirmed (3, 4), how the attackers got in (5), and whether AI or quantum matter (6). The turn is slide 7: the money Australians lose goes to scams, not to the technologies in the headlines. Slide 8 explains the mechanism (a breach gives a scammer believable details). Slides 9 to 11 then show that mechanism three times, each ending on the signal that exposes it. Slide 12 collapses the three signals into one action. Scam examples sit after the mechanism and before the advice so the advice is answering something the audience has just watched.

## Selections

| Layer | This deck uses | Catalogue |
| :--- | :--- | :--- |
| Archetypes | A-07 (2, 11), A-03 (3, 4, 7), A-05 (5), A-04 (6), A-08 (8, 9), A-09 (10), A-14 (12); slide 1 is a lobby (DS-242) | DESIGN-SYSTEM §3.2 |
| Disclosure | One panel per slide at most (DS-169, DS-228), always `data-disc` of a closed kind (DS-230): slide 2 `instances` (the six impressions and what the evidence shows), slide 3 `instances` (the 24 organisations by group), slide 4 `condition` (what the counts rest on, including the Woolworths 14 million versus 10.3 million, and the unverified samples), slide 5 `condition` (why “tricked staff” is mostly a guess), slide 7 `instances` (the five scam types and their losses), slide 8 `condition` (when a repeat leak adds little and when it adds risk), slide 12 `instances` (all seven steps of advice). Slide 7’s panel also carries the report counts and plain-English scam-type definitions; slide 8’s panel also carries the 1,205 breach count. Slides 1, 6, 9, 10, 11 have none. | DESIGN-SYSTEM §5.3 |
| Motion | Rise (arrival, every slide, affordance kind). Content motions, each with what it encodes: slide 2 the bulletin bracket lifts off four stories (the only link between them was the bulletin); slide 3 24 squares sort into four groups (classification, one square per organisation); slide 5 marks appear along a 2006 to 2025 time axis (the same methods recur across years); slide 7 one pulse on $2.18 billion (magnitude; the count-up was removed at stage 7 because it implied the loss accrued in under a second); slide 8 Current, dashed flow (direction from breach to ask); slides 9, 10, 11 step-by-step reveals in time order, with breach-derived details marked as they appear and the tell marked last (see slides.md for each). Slides 4, 6, 12 use Rise only, by choice: restraint where nothing in the argument changes over time. The scam reveals run longer than 500 ms in total and carry `--motion-long: illustration`; each step’s own entry stays inside 500 ms. Stop control, reduced motion and print follow the shell (DS-143, DS-218, DS-224). | DESIGN-SYSTEM §5.2 |
| Visuals | Inline SVG only. Slide 12 is a converging diagram: three asks (a payment, a code, a click) each join one box, “Contact them yourself”. Dot/square matrix (3), horizontal bar chart on a log-aware scale with numbers printed (4), time axis (5), two-column ledger (6), flow diagram with labelled connectors (8), message thread (9), swim-lane timeline with a marked gate (10), twin message bubbles with one marked difference (11). No raster. Icons from the shell’s Lucide sprite. The logo mark is inlined once on the lobby. | DESIGN-SYSTEM §4 |

## Brand tokens (recorded from the page and the site)

**Source of truth.** The page’s own `:root` block in `pages/au-breach-wave.html`, which maps onto `assets/css/tokens/colors.css` (the site’s `--moss-*`, `--steel-*`, `--ink-*`, `--night-*`, `--paper-*`, `--amber-*` scales).

**Light theme (shipping default; the page’s own light palette).**

| Role | Value | Site token |
| :--- | :--- | :--- |
| Ground (`--paper`) | `#f7f6f2` | `--paper-50` |
| Raised card | page uses `#ffffff`; deck uses `#fbfaf7` (tweak T2) | none |
| Sunken / alt ground | `#eeece5` | `--paper-100` |
| Ink | `#391211` | `--ink-800` |
| Ink, secondary | `#4a3f3d` | page value |
| Rule / hairline | `#cbc8ba` | `--paper-300` |
| Accent (the one) | text and lines `#a85a0c`, fills `#d97a12` | `--amber-700`, `--amber-600` |
| Positive (confirmed) | `#47693a` | `--moss-800` |
| Negative (alarm) | `#a3121a` | page value |
| Neutral | `#747577` | `--steel-500` |
| Link | `#47693a` | `--moss-800` |

**Dark theme (one override block, DS-012; the page’s own dark palette).** Ground `#101410` (`--night-900`), raised `#171c17` (`--night-800`), ink `#f7f6f2`, ink secondary `#c1c2c4`, rule `#3a463a`, accent `#f6921e` (`--amber-500`), positive `#93b981`, alarm `#ff5a4d`, neutral `#a6a8ab`, link `#a8c79a`. No pure black or white in either theme (DS-023).

**Type roles (DS-030).**

| Role | Face | Weights | Notes |
| :--- | :--- | :--- | :--- |
| Display | Space Grotesk | 500, 600, 700 | Headlines and big numbers; tracking about -0.02em; `text-wrap: balance` |
| Text | IBM Plex Sans | 400, 500, 600 (plus 400 italic if used) | Body and fragments |
| Mono | JetBrains Mono | 400, 500, 700 | Labels (uppercase, tracked 0.09em on the page; the design system sets ~1.4px, use that), numbers, the scam message interfaces |

**How fonts are loaded.** The page loads all three from Google Fonts by `<link>` (external, and the site’s `fonts.css` uses `@import`). That is not allowed in the deck (DS-001, DS-032): all three embed as base64 latin-subset `@font-face`. The plugin ships Space Grotesk and JetBrains Mono as ready faces in `$HTMLDECK/themes/faces/space-grotesk.css` and `jetbrains-mono.css` (OFL 1.1, licence in the file). **IBM Plex Sans is not shipped by the plugin and was not found on this host**, so stage 6 must source a latin woff2 subset (OFL 1.1) and write its licence comment beside it. If it cannot be sourced, fall back to Space Grotesk in the text role (the plugin’s own quarto theme does this) and record the deviation (open decision O-1). System font stacks (`system-ui`, `-apple-system`) in the page’s `--font` and `--display` are dropped from the deck (DS-031).

**Mark.** `pages/au-breach-wave/assets/logo-mark.svg` (26 KB, 9 filled paths, 240×240, viewBox 0 0 480 480; greys `#d2d3d5 #c1c0c2 #a6a8ab #757476 #5d5b5b #4d423f`, outline `#3b1514`, eye `#dd2223`, mouth `#f5b325`). Inlined once as an SVG `<symbol>`. Its fills are presentation attributes, which DS-214 forbids on SVG shapes, so stage 6 moves the nine fills into classes that read tokens.

**Shape.** Page: flat fills, 1px hairlines, 10px radius. Deck: 12 to 16 px cards (DS-049), with a soft shadow in light theme.

## Proposed visual tweaks (the owner allowed tweaks that improve appearance)

| # | Tweak | Why |
| :-- | :--- | :--- |
| T1 | Light theme is the shipping default; the page’s dark palette becomes the single override block. The page is dark-first with a light fallback by OS preference. | DS-024 sets light by default and DS-012 wants dark as one override block; projectors and print favour light. |
| T2 | Raised surfaces use `#fbfaf7`, not `#ffffff`. | DS-023 bans pure white; the difference from the ground stays visible. |
| T3 | Amber keeps one job: marking what to doubt or protect (attacker claims, details taken from a breach, the single fragile link). The page also uses it as the generic accent; the deck does not. Bottom lines are made prominent by size, weight and position (DS-203 lists accent colour among, not as the only, means). Confirmed stays green, alarm stays red. A legend shows all roles (DS-026). | DS-020 and DS-021: exactly one accent, and it must mean something. **Settled at stage 5: no conflict with DS-203**, which requires prominence and lists accent colour as one available means, not a required one. |
| T4 | Mark shown on a small night-green plate on the lobby, not bare on paper. | The light greys in the mark lose contrast on warm paper. |
| T5 | Page layout is replaced by the stage (1920×1080 design units; body 24 to 28 du; headline at most 6 words). The page’s side contents list becomes the shell ruler. | DS-033, DS-060, DS-091, DS-134. |
| T6 | Hover-only tooltips (the page’s dotted terms) become either plain text on the slide or a disclosure panel. The page’s glossary terms used on slides are defined in the slide’s own words. | DS-163: never hover-only. |
| T7 | Hatched and dashed marks from the page (hinted and guess entries) are kept and used for “claimed” and “unclear” groups, so status is encoded by pattern as well as colour. | Colour is not the only encoding (WCAG 1.4.1); keeps the page’s own vocabulary. |

## Quality bar — additions only

- Every scam example slide carries a visible “Illustration: invented example” label, and all names, numbers and addresses in it are obviously fictional: `.example` domains only (RFC 2606), people named “Sample” or “Example”, bank called “Example Bank”, account and phone numbers masked (for example `••••0000`), no real brand, no working link. No dollar amount, count or percentage appears in the three examples.
- Each example ends on the signal that exposes the scam and the one action that defeats it, stated in the bottom line or the signal pane, never behind a disclosure.
- Each scam reveal reaches its completed state at load for reduced motion, print and the reading view (all steps shown), and has a keyboard-operable Replay control. No step requires a click to complete the slide (X-09).
- Fonts verified embedded (no network request) by the check; no `https://` href anywhere. The page’s three external citations (National Anti-Scam Centre, ACCC, OAIC) on slides 7 and 8 are plain text (open item 3 in the slides file keeps the owner’s option to link them).

## Sources and the figure ledger

Read from `/home/freman/dev/tmck-code.github.io/pages/`. One source document supplied.

| Slug | Source | What it carries |
| :--- | :--- | :--- |
| `au-breach-wave` | Media vs reality in Australia’s breach wave | Every statistic and claim on slides 2 to 8 and 12; the order and the brand. The page itself cites National Anti-Scam Centre (Targeting Scams 2025), ACCC and OAIC for the scam and breach-count figures. |

The scam examples (slides 9, 10, 11) are illustrative: they rest on no source (`Sources: none`, with the illustration label standing in the mark’s place), and they carry no statistics.

This ledger was rewritten from the built deck (stage 7 fixes, 2026-12-11). Each value is the figure as the deck shows it. “Used on” is the file position of the slide that shows it; “(panel)” means it sits in that slide’s closed disclosure panel. Every row was checked against `pages/au-breach-wave.html` by the stage 7 review (hand check, 0 disagree). The review’s tool run reported FIG-1, FIG-3 and FIG-4 hits. All are tool artefacts: a date-format difference (“11 Dec” against “2026-12-11”), “8 of the 11” against “11”, a shared “illion” label, and five date pairs. No figure is open. One value on slide 9 is not a statistic and is not in the ledger: “Call the family on a number you already have” (slides.md open item 5).

| Figure | Value | Origin | Used on |
| :--- | :--- | :--- | :--- |
| Unrelated stories run together | four | `au-breach-wave` §How the news tangles this up | 2 |
| Impressions checked against evidence | six | `au-breach-wave` §How the news tangles this up (table) | 2 |
| Research papers published | 30 Nov | `au-breach-wave` §How the news tangles this up | 2 |
| NAB outage began | 9 Dec | `au-breach-wave` §What actually happened | 2 |
| Regulators’ briefing | 10 Dec | `au-breach-wave` §How the news tangles this up | 2 |
| Organisations reviewed | 24 | `au-breach-wave` §What actually happened | 3, 5 |
| Confirmed break-ins | nine | `au-breach-wave` §What actually happened | 3 |
| Supplier breaches | four | `au-breach-wave` §What actually happened | 3 |
| Unclear what happened | ten | `au-breach-wave` §What actually happened | 3 |
| Outage | one | `au-breach-wave` §What actually happened | 3 |
| Australia Post customers | about 5 million | `au-breach-wave` §How much data | 4 |
| Bunnings | about 70,000 | `au-breach-wave` §How much data | 4 |
| Boost Juice | about 15,000 | `au-breach-wave` §How much data | 4 |
| Crown | about 10,000 | `au-breach-wave` §How much data | 4 |
| Companies with a confirmed number | four | `au-breach-wave` §How much data | 4 |
| Woolworths database size | about 14 million | `au-breach-wave` §How much data | 4 (panel) |
| Woolworths seller’s claim | 10.3 million | `au-breach-wave` §How much data | 4 |
| Ways in confirmed | 7 of 24 | `au-breach-wave` §How the attackers got in | 5 |
| Of those, supplier | four | `au-breach-wave` §How the attackers got in | 5 |
| “Tricked staff or stolen logins” resting on expert opinion | 8 of the 11 | `au-breach-wave` §How the attackers got in | 5 (panel) |
| Major Australian incidents reviewed since 1989 started by a person or a password | 9 of 21 | `au-breach-wave` §How the attackers got in | 5 |
| NAB DDoS | 2006 | `au-breach-wave` §How the attackers got in | 5 |
| Commonwealth Bank DDoS | 2016 | `au-breach-wave` §How the attackers got in | 5 |
| Census DDoS offline | almost 43 hours (2016) | `au-breach-wave` §How the attackers got in | 5 |
| Medibank | 2022 / 9.7 million people | `au-breach-wave` §How the attackers got in | 5 |
| MGM casinos | 2023 | `au-breach-wave` §How the attackers got in | 5 |
| Qantas | 2025 / 5.7 million customers | `au-breach-wave` §How the attackers got in | 5 |
| UK agency rating of automated advanced attack | unlikely to 2027 | `au-breach-wave` §AI and quantum computing | 6 |
| Reported scam losses, 2025 | $2.18 billion | `au-breach-wave` §The real cost: scams | 7 |
| Change on 2024 | up 7.8% | `au-breach-wave` §The real cost: scams | 7 |
| Per day | about $6 million | `au-breach-wave` §The real cost: scams (page: $2.18 billion divided by 365) | 7 |
| Scam reports | 481,523 / down 2.3% | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Reports involving a loss | 274,577 | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Top five types’ share of losses | 60% | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Investment losses | $837.7m | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Payment redirection losses | $166.8m | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Romance losses | $139.9m | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Phishing losses | $97.6m | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Remote access losses | $69.9m | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Breaches notified to the regulator, 2025 | 1,205 (most since 2018) | `au-breach-wave` §The real cost: scams | 8 (panel) |
| Top-five scam types that start by pretending to be someone you trust | three of five | `au-breach-wave` §The real cost: scams | 8 |
| Phishing reports to Scamwatch, 2025 | 65,361 | `au-breach-wave` §The real cost: scams | 7 (panel) |
| Status date | 11 Dec 2026 | `au-breach-wave` §Footer (status line) | 1 |
| Steps of advice | seven | `au-breach-wave` §What to do | 12 |

## Outline

Slide 1 is the lobby (DS-242): topic, presenter, occasion, nothing from the argument. The position counter counts slides 2 to 12 as 1 to 11.

| # | Archetype | Title — a claim, not a topic | Bottom line |
| :-- | :--- | :--- | :--- |
| 1 | Lobby (front matter, DS-242) | Media vs reality in Australia’s breach wave | A plain-English guide to two weeks of hacking headlines. |
| 2 | A-07 Before / After | News bulletins merged four stories | Four unrelated stories sounded like one giant attack, and the evidence does not show one. |
| 3 | A-03 Single Number | Only nine are confirmed break-ins | Of 24 organisations, nine confirm a break-in, four a supplier breach, ten are unclear and one was an outage. |
| 4 | A-03 Single Number | Only four counts are confirmed | Only four companies have confirmed how many people were affected. |
| 5 | A-05 Animated Trajectory | Known break-in methods are not new | Known ways in are old and simple: a person, a password, a website flaw or a supplier. |
| 6 | A-04 Two-Column Ledger | Nothing links AI or quantum here | Nobody has publicly linked any of these incidents to AI, quantum computing or broken encryption. |
| 7 | A-03 Single Number | The real cost is scams | Scams took about $6 million a day from Australians in 2025. |
| 8 | A-08 Process / Flow | Breaches make scams believable | A caller who knows your name, address and a recent order sounds like the real company. |
| 9 | A-08 Process / Flow (illustration) | Real names make old scams believable | Knowing your relative’s name and your account details does not show who is writing. |
| 10 | A-09 Timeline with a Gate (illustration) | Reading out a code unlocks accounts | Never give a one-time code to anyone, even a caller who seems to be your bank. |
| 11 | A-07 Before / After (illustration) | Only the link is different | A message that quotes your name and a recent order can still carry a link to the wrong site. |
| 12 | A-14 Verdict / Close | One habit stops all three scams | When anyone asks for a code, a payment or a click, contact them yourself on a number or site you already trust. |

### Outline notes for stage 4 (not for the gate)

- Slide 4 and slide 7 are the two A-03 slides whose display figures are “4” and “$2.18 billion”; slide 3’s display figure is “9 of 24”. Three Single Number slides is a risk to pacing (D2). **Settled at stage 5: 3 and 4 are not merged.** Slide 3 claims what is confirmed (a classification of 24); slide 4 claims how many people are counted (five numbers). One slide would carry two claims, a matrix and a bar chart (DS-083). Twelve slides stay.
- Slides 9 to 11 each carry exactly one tell: unsolicited contact and a fee before money (9); the code arrives while the caller is on the line and the caller asks for it (10); the link’s domain differs from the real one (11). The matching action on each is the slide 12 habit.
- The user’s phrase “Nigerian prince” is the best-known advance-fee scam. The deck calls it the “advance-fee (‘inheritance’) email” on slide 9 and does not tie it to a nationality.
- Slides 9 to 11 are new content, not in the source page; their advice (call the relative on a known number, call the bank back on the number on its website, go to the company’s own site or app instead of the link) follows the page’s item 1 (“Never give a one-time code to anyone. Call back on the number on the bank’s website.”). Only that sentence is in the page; the other two are the same habit applied.

## Open decisions

Recorded at stage 4 (2026-12-11).

**Gate 2 (detailed-spec sign-off): declined (recorded again at stage 7: the owner said go ahead).** The owner said go ahead. The review’s own fixes are applied. Stage 5 ran on 2026-12-11. It settled T3 against DS-203, the 3-and-4 merge question, the slide 12 chip numbering, and verified the figures against the source page. Items needing an owner decision (plain-text citations, relative link outcome, advice on slides 9 to 11, lobby label) stay unresolved in `au-breach-wave-slides.slides.md` under “Open — needs a decision”. None is marked closed by guess.

| # | The question | Decision | Status |
| :-- | :--- | :--- | :--- |
| O-1 | IBM Plex Sans cannot be sourced offline. Embed it from a network copy at build time, or use Space Grotesk for text? | Decided by the owner’s instruction: embed IBM Plex Sans (latin woff2, 400, 500, 600, OFL 1.1) as base64, fetched from a public source. The request carries no user or project details. If the fetch fails, use Space Grotesk for body text and record the deviation here. | Decided and done at stage 6: IBM Plex Sans (latin, 400/500/600) is embedded as base64. No fallback was needed. |
| O-2 | Deck omits the page’s 24-incident detail list, glossary, source list and “still not known” list (DS-084 forbids cutting, allows folding). | Decided by the owner’s instruction: the four omitted items stay out. Slide 12 carries one line: per-incident detail and sources are on the original page, as the relative link `au-breach-wave.html`. If the zero-external-references checker rejects a relative href, state the page name as plain text and record that here. | Decided. Stage 6 result: DS-001 (zero external references) rejected the relative link, so slide 12 names the page as plain text, “au-breach-wave.html”, with no href. Slide 3’s panel folds the 24 names; slide 4’s panel folds the “counts rest on” points. |

**Ledger changes at stage 4.** The 65,361 phishing-report figure moved from slide 11 to slide 7’s panel, because slides 9 to 11 carry no statistics. One row added: the status date on slide 1.

## Build deviations (recorded at stage 7, 2026-12-11)

Where the built deck differs from the spec above, the deck is what shipped.

- **Font (O-1).** IBM Plex Sans is embedded as base64 (latin woff2, 400, 500, 600, OFL 1.1). No fallback to Space Grotesk for body text was used.
- **Slide 12 link (O-2).** DS-001 rejected the relative href. The page name `au-breach-wave.html` is plain text.
- **Gate 2.** Declined. The owner said go ahead.
- **Slide 1.** The headline is “Media vs reality” (DS-091 caps a headline at 6 words). A standfirst reads “in Australia’s breach wave”. The full title stays in the tab title, nav label and `data-name`. Left-aligned, mark at bottom right, no provenance mark (front matter is exempt).
- **Palette.** The dark neutrals are warm (`#14130f`, `#1b1a15`, `#3a382f`, `#524f43`, `#7a7666`, `#0c0b09`), not night-green, because DS-020 reads the dark ground hue as the neutral family. Caution and accent are the same amber (`#a85a0c` light, `#f6921e` dark). The raised-card colour `#fbfaf7` (T2) has no token and is not used. Cards are unfilled outlines (a filled card failed DS-219).
- **Counter.** The shell counter excludes slide 1 (`data-stage="front"`), so it reads one lower from slide 2. The printed contents page and the aria labels use file positions. This is a shell behaviour and is not changed.
- **Slide 4.** The headline was changed at stage 7 from “Most reported numbers are unverified” to “Only four counts are confirmed”, because the figure shows four confirmed bars and one claim. The fuller design (the page’s other claimed counts as hatched bars with a legend) is not built. It is an open item for the owner.
- **Slides 11 and 12 headlines.** Changed to “Only the link is different” and “One habit stops all three scams” (the earlier wording used figurative verbs, DS-208).
- **Slide 7.** The count-up was removed (DS-150). The figure stays as text with one pulse. The two report counts (481,523 and 274,577) moved into the panel. The panel also defines payment redirection, phishing and remote access in the page’s words.
- **Slide 8.** The 1,205 breach count moved into the panel (it was a second point on the face).
- **Slides 6 and 12.** ASD is expanded once where it first appears on each slide: “the federal government’s cyber security agency”.
- **Slide 12.** The three chips were replaced by a converging diagram (DS-123, card grid). The three arrow labels are deck wording, not page text: “call a number you trust”, “never read it out”, “open the site yourself”. They restate page step 1 and the slide 9 to 11 actions. Owner to confirm (same status as open item 5).
- **Slides 9 to 11.** Provenance reads “Invented example: no source”. These slides carry no statistics. The content area is centred vertically.
- **Page quick view.** The page’s quick view is refused because it breaks the checks.
- **Replay and motion tokens.** `--long-ease` and `--long-delay` are the licensed long band for the scam reveals.
- **Replay and panel fixes (2026-12-11).** Replay control on slides 9 to 11 is hidden (not removed from layout) under reduced motion and the stop control. Slides 7 and 8 panels widened to 1728 du so they end above the bottom line. Detail in the slides spec build deviations.

## Open at stage 7 (unresolved, owner decisions)

- **O-2 and DS-084.** The omitted page items (incident list, glossary, source list, unknowns list) are omitted, not folded, so the tool logs a DS-084 fail. The page also says “Figures may change as companies update their statements”; the deck’s only date is on slide 1. A caveat on slide 4 would contradict O-2. Unresolved.
- **Slide 4 best design.** Add the page’s other claimed counts as hatched bars with a “claimed” legend. Larger build. Unresolved.
- **Item 5.** “Call the family on a number you already have” (slide 9) is not page text. Unresolved.
- **Slide 12 arrow labels.** Deck wording, see above. Unresolved.
- **Counter and contents page.** The counter reading one lower, and the contents-page 3-line clamp clipping summaries on cards 3, 5, 6, 8, 9, 10 and 12, are shell behaviours. Not editable here. Unresolved.
- **Live motion.** Slide 2, 3 and 5 motions and the step reveals on slides 9 to 11 were not watched live (`render.py motion` does not list them). Someone with a display should watch them once.
- **Slides 7 and 8 panel height.** With the added rows the open panels are tall. Slide 7’s panel overlaps the bottom line while open. Slide 8’s panel ends just above it. Checks pass. Owner may prefer shorter panels.
- **Denominators.** “9 of 24” (confirmed break-ins) and “9 of 21” (person or password) match the page but could be confused. No change made.
