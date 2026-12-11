# MEDLENS: 5-minute project presentation script

**Format:** 9 slides, 16:9 (1920×1080), English. About 690 spoken words at roughly 140 words per minute comes to 5:00.
**Visual language:** the navy pharma style from the reference (see `style-sketch/`).
**Rule for every number:** each figure on a slide comes from the repository (the README, the DDInter manifest or the processed CSV). I have not added any outside statistics.

---

## Slide 1 · Title (0:00–0:20, 20 s)

**On screen**
- Large wordmark: **MEDLENS**
- Subtitle: *An AI agent that checks drug-drug interactions, grounded in DDInter 2.0*
- Hero visual: a glass capsule whose contents are an interaction network of nodes and edges
- Footer: team name · course or event · 2026

**Say**
> "Hi, we're [team]. This is MEDLENS, an AI agent that tells you whether the medicines you take together are dangerous, and why. In the next five minutes we'll cover the problem, how the agent works, and a live result."

---

## Slide 2 · The problem (0:20–0:55, 35 s)

**On screen.** Title: *One prescription, many medicines, and nobody checks every pair.* Three cards:
1. **More drugs, more pairs.** 5 medicines already make 10 pairs to check.
2. **Brand names hide ingredients.** *Coumadin* is warfarin and *Advil* is ibuprofen. Patients only see the box.
3. **Some pairs are serious.** Warfarin + Ibuprofen is rated **Major** in DDInter because of bleeding risk.

Bottom strip: **Result:** risky combinations go unnoticed until something goes wrong.

**Say**
> "Many patients, especially older people, take several medicines at once. The number of pairs grows quickly: five drugs is already ten pairs. Labels use brand names, so people don't know that Coumadin is warfarin or that Advil is ibuprofen. That particular pair is rated Major because together they raise bleeding risk. Checking every pair by hand isn't realistic for a patient."

---

## Slide 3 · What MEDLENS does (0:55–1:30, 35 s)

**On screen.** Title: *Three steps, about a minute.* A sequence of three cards:
1. **Add drugs, or take a photo.** Type names, paste a list, or photograph a box or a Vietnamese prescription. Brand names become active ingredients.
2. **The agent checks every pair** against the interaction database.
3. **Risk level and next steps:** an overall verdict, a per-pair explanation, what to watch for, and cited sources.

Visual: the real MEDLENS UI (landing page and result page screenshots).

**Say**
> "MEDLENS takes three steps. You type your drugs, or just photograph the box or the prescription; it also reads Vietnamese prescriptions. The agent checks every pair, then gives an overall risk level, an explanation for each pair, concrete things to watch, like black stools or an INR test, and the sources behind each claim."

---

## Slide 4 · Built on real data (1:30–2:10, 40 s)

**On screen.** Title: *Grounded in DDInter 2.0, not in the model's memory.* The main visual is one horizontal bar of **160,235 pairs** split by severity:
- Major **26,914** · Moderate **96,675** · Minor **6,833** · Unknown **29,813**
- Side figures: **1,939 drugs** from the official exports; **+134,929 pairs / +337 drugs** crawled from DDInter's public listings. The database holds **295,164 pairs, 2,276 drugs**.
- Small note: "Unknown ≠ minor. No record ≠ safe."

**Say**
> "The knowledge doesn't come from the language model. It comes from DDInter 2.0, a curated interaction database. We imported its official exports: 160 thousand pairs across about 1,900 drugs, each with a risk level. The exports miss some important pairs. Sildenafil with nitroglycerin, a contraindication, is one example. So we also crawled DDInter's public listings, which brings the total to about 295 thousand pairs. Two rules matter here: 'Unknown' is never treated as minor, and 'no record' never means safe."

---

## Slide 5 · How the agent works (2:10–3:00, 50 s)

**On screen.** Title: *The database decides; the AI explains.* Pipeline diagram:

`Input (text / photo)` → **resolve_drugs** (exact → alias → vector search, MiniLM embeddings) → **check_interactions** (SQLite lookup, severity from DDInter) → **evidence** (DDInter pages, FDA labels from DailyMed) → **submit_report** → **guard** → report

Callouts:
- About **3 agent turns** per query, down from about 20 LLM calls in the first Python prototype.
- The **guard** blocks the model from changing any severity the database set.
- Every claim must cite a source ID such as `[S1]`; **uncited claims are deleted automatically.**

**Say**
> "Here's the core idea. The language model doesn't decide whether a pair is dangerous; the database does. The agent has three tools. resolve_drugs maps whatever the user typed, including brand names and misspellings, to a database drug using exact matches, aliases and vector search. check_interactions looks up every pair in SQLite. Then submit_report writes the explanation. Before the report reaches the user, a guard checks it: the model can't change a severity, and any claim that doesn't cite a real source is deleted. A query takes about three agent turns; our first Python version needed about twenty LLM calls."

---

## Slide 6 · Live result: Warfarin + Ibuprofen (3:00–3:50, 50 s)

**On screen.** Title: *What a user actually sees.* A large screenshot of a real result page:
- Verdict: **Major**, the severity gauge, the emergency card ("when to get help")
- Pair insight: *why it's harmful*, a mechanism chain, a body map of the affected organs
- A trust panel with DDInter and FDA citations

Small thumbnails of the other features: 3D interaction graph · PDF report for the doctor · follow-up chat · medicine cabinet.

**Say**
> "This is a real result for warfarin and ibuprofen. The verdict is Major, straight from DDInter. Below that, the agent explains why in plain language. Warfarin thins the blood, ibuprofen irritates the stomach and affects platelets, and together they raise the risk of bleeding. The body map shows which organs to watch, and every sentence links to its source. You can export a PDF to bring to your doctor, ask follow-up questions in chat, save your medicine cabinet, or explore the whole network in 3D."

*(If there's time for a live demo, replace the screenshot with the live site: ddi-detect-agent.pages.dev.)*

---

## Slide 7 · Engineering (3:50–4:20, 30 s)

**On screen.** Title: *Small, testable, deployed.* Four cards:
1. **Backend:** TypeScript, Hono, pi-agent-core; SSE streaming of progress.
2. **Data:** SQLite + 384-dim vectors (transformers.js, local; no embedding API).
3. **Frontend:** React + Vite, Tailwind, three.js graph, PDF export.
4. **Quality:** vitest unit and HTTP tests, a golden evaluation set, deterministic tests with no network access.

Deployment line: Cloudflare Pages (frontend) · Cloudflare Tunnel → backend.

**Say**
> "On the engineering side, the backend is TypeScript with a small agent framework, and it streams progress to the browser. Drug-name embeddings run locally, so name matching needs no external API. We have unit tests, HTTP tests and a golden evaluation set, and the app is deployed on Cloudflare."

---

## Slide 8 · Limits and next steps (4:20–4:45, 25 s)

**On screen.** Two columns.
- **MEDLENS helps you:** see which pairs need attention · prepare questions before a visit · print results for your doctor
- **MEDLENS does not replace:** diagnosis or prescribing · stopping or changing medicine · emergencies (call 115)

Next steps: user accounts and authentication · clinical validation with pharmacists · more evaluation cases.
License note: DDInter data is CC BY-NC-SA 4.0, non-commercial.

**Say**
> "MEDLENS is a safety net, not a doctor. It helps you spot risky pairs and prepare questions, but it doesn't diagnose or change prescriptions. Next, we want proper accounts, validation with pharmacists, and a larger evaluation set."

---

## Slide 9 · Closing (4:45–5:00, 15 s)

**On screen.** **MEDLENS:** *Know before you take it together.* Live URL and QR code to `ddi-detect-agent.pages.dev`. "Thank you · Questions?"

**Say**
> "Try it yourself at the link or the QR code. Thank you. We're happy to take questions."

---

### Timing summary

| # | Slide | Time |
|---|---|---|
| 1 | Title | 0:20 |
| 2 | Problem | 0:35 |
| 3 | What it does | 0:35 |
| 4 | Data | 0:40 |
| 5 | Agent architecture | 0:50 |
| 6 | Live result | 0:50 |
| 7 | Engineering | 0:30 |
| 8 | Limits and next steps | 0:25 |
| 9 | Closing | 0:15 |
| | **Total** | **5:00** |

### Open questions for you
1. Team names, course or event name for slide 1?
2. English or Vietnamese on the slides? (The app UI is Vietnamese.)
3. Live demo on slide 6, or screenshots only?
4. Is there anything to cut or add (for example, results from the evaluation set)?
