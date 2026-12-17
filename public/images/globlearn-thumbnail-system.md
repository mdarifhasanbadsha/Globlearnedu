# GL Education — Thumbnail Generation System

**Version 1.0 · for Facebook Reels / Instagram Reel / YouTube Shorts covers (9:16)**

Built on the brand colour system (White · Red · Logo Blue) and the layout patterns observed in 220 reference thumbnails from ChinaEdu Bangladesh and AR Education.

---

## 1 · What to send to the AI

```
TOPIC:  one line — what the video is about
IMAGE:  photo file or URL (student / campus / subject)
INFO:   2–4 short facts — date, scholarship, university, program, fee, phone
TYPE:   one of the 13 categories below, or AUTO
LINKS:  logo · colours · this system · template  (raw links below)
```

Everything else — layout, type, colour, hierarchy — the agent decides using this system.

---

## 2 · Links (fetch these — they are the source of truth)

| Asset | Raw link |
|---|---|
| **Logo** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/GlobLearn_Education_1024x1024.png |
| **Colour tokens — JSON** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-colors.json |
| **Colour tokens — CSS** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-tokens.css |
| **Colour board — PNG** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-board.png |
| **This system — MD** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-system.md |
| **This system — JSON** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-spec.json |
| **Layout template — PNG** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-template.png |
| **Sample output — PNG** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-example.png |

---

## 3 · Canvas

| Property | Value |
|---|---|
| Aspect ratio | **9:16** |
| Master size | **1080 × 1920 px** |
| Hi-res export | 2160 × 3840 px (same ratio, 2×) when asked for print/large |
| Reference size | the saved reference thumbnails are 540 × 960 — never export below 1080 × 1920 |
| Format | PNG (preferred) or JPG quality ≥ 95, sRGB |
| Filename | `gl_thumb_<topic-slug>_1080x1920.png` |

---

## 4 · Safe zones (1080 × 1920)

Facebook overlays interface on the reel. Keep content out of the edges:

| Zone | Area | Rule |
|---|---|---|
| Top bar | y 0–200 | header only — logo ok; **no headline here** |
| Bottom caption | y 1480–1920 | **no text** — background/photo only |
| Right icon column | x 940–1080, y 600–1480 | **no text, no face** — like/comment/share icons |
| Safe content area | x 60–1020, y 200–1480 | put all key content here |

---

## 5 · Layout zones (1080 × 1920)

| Element | Position | Size |
|---|---|---|
| **Logo** | x 60–340, y 70–240 | on a white tile, clear space ≥ height of "G" |
| **Eyebrow** | x 60–800, y 250–310 | uppercase, 28 px, royal, letter-spacing 5 px |
| **Headline** | x 60–760, y 310–780 | serif 110–150 px, 2 lines, **one red word** |
| **Subline** | x 60–900, y 800–900 | sans 38–44 px, slate |
| **Badge / seal** | x 790–1030, y 250–490 | red circle or ribbon, 1 per thumbnail |
| **Photo** | x 500–1040, y 800–1340 | bright, natural, rounded frame or cut-out; face ≥ 35% frame height |
| **Info chips** | x 60–480, y 930–1280 | 2–4 chips: intake · scholarship · fee · ranking |
| **CTA strip** | x 60–1020, y 1360–1480 | red bar, white text, 36 px: `Apply now · globlearnedu.com` |

---

## 6 · Typography

| Role | Font | Size | Colour |
|---|---|---|---|
| Headline | **Fraunces** / **Playfair Display** (serif); Noto Serif SC (中文) | 110–150 px, line-height 1.05, weight 600–700 | GL Navy `#0A1F44`, **one word in China Red** |
| Eyebrow | Inter / Manrope, uppercase | 26–30 px, letter-spacing 4–6 px | GL Royal `#1030B0` |
| Subline | Inter / Manrope | 38–46 px | Slate `#5B6577` |
| Chips | Inter / Manrope, semibold | 30–36 px | Royal on Ice `#F2F7FE` |
| CTA | Inter / Manrope, bold | 34–42 px | white on China Red |
| Big number | Fraunces / Playfair | 200–320 px | Red or Royal |

**Max 3 font sizes per thumbnail.** One serif weight, one sans family. No gradient text, no drop shadows on type.

---

## 7 · Colour (from the colour links)

- **White `#FFFFFF`** — the stage, ~55% of the design
- **GL Royal `#1030B0`** — headline base, subheads, links
- **GL Azure `#1080F0`** — one highlight shape, icon, underline
- **China Red `#C4161C`** — the loud colour: one red headline word, the seal, the CTA. Keep total red under ~15% of the frame.
- **Champagne Gold `#C6A15B`** — 2 px rule or 1 px line, nothing more
- **Ice `#F2F7FE`** / **Sky `#DCEBFF`** — light fills and soft shapes
- **GL Navy `#0A1F44`** — display text only, never a background
- No dark panels. No red gradients. Never red area with blue text.

---

## 8 · Category recipes — pick the layout by topic

| Type | Layout | Must-have elements |
|---|---|---|
| **01 Scholarship & Funding** | Big number left, student photo right, chips below | "100%" huge (red), gold ribbon, fee chip, red CTA |
| **02 Intake & Deadlines** | Large date + "LAST CALL" ribbon, clock/countdown, photo small | deadline date, intake label, urgency red bar, 1 photo |
| **03 CSCA & Exam Prep** | Exam-date callout, FREE stamp, checklist, laptop/phone mock | exam date, "FREE", 3–4 bullet points, device |
| **04 Visa Success** | Student + grant letter, red success ribbon, flags | "Visa Success", name, university line, red ribbon |
| **05 Admission Offers** | Student holding an offer letter, document mock | "Admission Success", letter mock, university logo |
| **06 University Spotlight** | Campus hero photo, ranking badge, tuition table | university name, QS badge, tuition/fee table, intake tag |
| **07 Programs & Majors** | Subject photo (plane/medical/chip), program list | major name, 2–4 career icons, eligibility chips |
| **08 Student Journey & Airport** | Group photo at airport, flight-path line, suitcase | "Successfully Arrived", group photo, route/city tag |
| **09 Campus & Student Life** | Bright campus/food/lab photos, 2–3 grid, caption strips | campus/food/lab photo, short caption, university tag |
| **10 Events & Expos** | Event poster: date/time/venue, ticket motif, speakers | event name, date, time, venue, countdown/free entry |
| **11 News & Society** | City skyline / global event, large numbers | event title, city, 2–3 big stats, calm layout |
| **12 Brand & Consultation** | Consultant portrait, office photo, trust numbers | "Book FREE Consultation", portrait, 3 trust stats |
| **13 Study in China Info & Tips** | Text-led: big question, checklist, comparison chips | question, 3–5 points, one red highlight |

**AUTO rule:** if TYPE is empty, infer from TOPIC and INFO — e.g. "March Intake 2027" → 02; "100% Scholarship" → 01; "Visa approved" → 04; a university name → 06; "MBBS" → 07.

---

## 9 · Photo handling

- Use the provided image **bright and natural** — no dark or heavy tinted grade.
- People: face unobstructed, large (≥ 35% of frame height), eye-line near upper third.
- Cut out the subject on white or place in a **rounded frame (radius 24–40 px)**; never lose the face under text.
- If the photo is dull: lift exposure, keep skin natural, place it inside a white rounded frame with a subtle shadow.
- If no image is provided: use a large white/ice card plus an azure shape and a subject icon — no stock-photo guesswork.

---

## 10 · Quality bar — check before delivering

- [ ] 1080 × 1920 px, 9:16, sharp at 100%
- [ ] Legible at **150 px wide** (feed preview thumbnail) — headline readable, one focal point
- [ ] No text in bottom 440 px, no text/face in right 140 px below y 600
- [ ] Headline ≤ 2 lines, one word red; max 3 font sizes
- [ ] White background; no dark panels
- [ ] Logo on white tile, not distorted, clear space respected
- [ ] Correct facts: dates, amounts, university, phone — copied exactly from INFO
- [ ] Gold only as hairline; red under ~15% and never as a background
- [ ] No lorem ipsum, no watermarks, no misspellings
- [ ] Deliver 1080×1920 PNG (+ 2160×3840 master if requested)

---

## 11 · Copy-paste prompt for an AI/agent

```
You are designing a Facebook Reels thumbnail for GL Education (GlobLearn Education), a Study-in-China consultancy.

TOPIC: {{topic}}
IMAGE: {{image path or URL}}
INFO:  {{2–4 facts: date, scholarship, university, program, fee, phone}}
CATEGORY: {{one of 01–13, or AUTO}}

Before designing, fetch these sources and follow them exactly:
- Brand colours (JSON): https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-colors.json
- Brand colours (CSS):  https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-tokens.css
- Colour board:         https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-board.png
- Thumbnail system:     https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-system.md
- Layout template:      https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-template.png
- Logo:                 https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/GlobLearn_Education_1024x1024.png

Rules: 1080×1920 (9:16), white background, navy serif headline with ONE red word,
one azure shape, gold hairline, red seal or red CTA (not both loud), logo top-left on a white tile.
Keep all text inside y 200–1480 and clear of the right 140 px; bottom 440 px stays empty of text.
Legible at 150 px wide. Premium, bright, high-resolution, crisp.

Deliver one PNG at 1080×1920 named gl_thumb_<topic-slug>_1080x1920.png.
```

---

## 12 · What NOT to do

- No dark or black backgrounds; no navy panels
- No red background with blue text
- No more than one red headline word, no more than one seal
- No text in the bottom 440 px or the right icon column
- No logo on a busy photo or directly on blue
- No gradient red, no gradient text, no drop shadows on type
- Do not invent dates, fees, rankings or university names — use INFO exactly
