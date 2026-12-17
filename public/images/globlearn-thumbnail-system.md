# GL Education — Thumbnail Creative Brief

**Version 2 · Facebook Reels / Instagram Reel / YouTube Shorts (9:16)**

> This is a **brief, not a template**. Design every thumbnail from scratch for its topic and image. No two thumbnails should share the same layout. Only the hard rules below are fixed — everything else is the designer's call.

---

## 1 · What to send

```
TOPIC:    one line — what the video is about
IMAGE:    a photo, or a URL (student / campus / subject)
INFO:     1–4 facts: date, scholarship, university, program, fee, phone
CATEGORY: optional — 01–13, or leave empty for AUTO
```

Everything else is decided by the designer from the topic.

---

## 2 · Links (source of truth)

| Asset | Raw link |
|---|---|
| **Logo** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/GlobLearn_Education_1024x1024.png |
| **Colours — JSON** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-colors.json |
| **Colours — CSS** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-tokens.css |
| **Colour board** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-board.png |
| **This brief — MD** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-system.md |
| **This brief — JSON** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-spec.json |
| **Reference library — JSON index** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/references/index.json |
| **Reference library — gallery** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/references/index.html |
| **Reference library — all 220 zip** | https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/references/reels-reference-all-220.zip |

---

## 3 · Hard rules — the only fixed things

**Canvas**
- 9:16, master **1080 × 1920 px** (export 2160 × 3840 for print)
- PNG, or JPG at quality ≥ 95, sRGB
- File name: `gl_thumb_<topic-slug>_1080x1920.png`

**Readability**
- Headline readable when the thumbnail is **150 px wide** in the feed
- One focal point; nothing decorative that fights it
- Headline short — 2–3 lines max

**Platform safe areas** (this is the only geometry that is fixed)
- Bottom **1480–1920**: keep empty of text — caption/audio overlay sits there
- Right **940–1080 below y 600**: keep clear of text and faces — icon column
- Top **0–200**: header zone — calm; small logo/mark is fine
- All key content in the middle 3/4 of the frame

**Logo**
- Must appear, on a **white tile**, undistorted, clear space ≥ height of the "G"
- Never directly on blue, never on a busy photo

**Brand colour**
- White-dominant background — no dark panels
- Logo blue + China red are the loud colours; azure/sky as soft shapes; gold as hairline only
- No red background with blue text, no dark navy backgrounds

**Facts**
- Use INFO exactly — dates, amounts, university names, phone
- Never invent facts, never misspell, no placeholder text

---

## 4 · Freedom — this is where the design happens

Everything below is **open** and should change from thumbnail to thumbnail:

- **Composition** — headline left/right/centre; photo full-bleed, side, cut-out, circular, tilted, in a collage
- **Photo treatment** — cut-out subject, rounded frame, arch, full-bleed with a white scrim, split, collage
- **Background** — white, ice, sky, a large azure shape, a soft gradient; never dark
- **Typography** — serif headline scale and weight, one red word, all-caps kicker; a big number hero
- **Information style** — chips, table, list, badges, icons, stat blocks
- **Accent objects** — seal, ribbon, ticket, corner marks, thin gold rules

**Variety rule:** a new thumbnail must not repeat the previous one's composition. Change at least three of: photo position, headline alignment, background treatment, accent shape, badge/seal placement, how the facts are shown.

---

## 5 · Composition ideas — remix, don't copy

1. **Big-number hero** — 100% / 2027 / #1 dominates; subject small or cropped beside it
2. **Split editorial** — headline column one side, full-height photo the other, white gutter
3. **Cut-out subject** — person breaks out of a circle or rounded frame, headline behind/around
4. **Full-bleed photo + white scrim** — bright photo, clean white panel carrying the type
5. **Centred stack** — kicker → headline → subline, photo below in an arch/rounded frame
6. **Stat block** — portrait + 3 big numbers stacked with hairline dividers
7. **Chip infographic** — 3–4 info chips on a white card, subject to the side
8. **Collage** — 2–3 photos in a grid with caption strips
9. **Event poster** — big date, venue, ticket motif, countdown
10. **VS split** — two options compared side by side
11. **Minimal type-led** — huge type, one azure shape, one small photo — no clutter
12. **Seal & burst** — circular red seal, radial marks, subject at edge

Every one of these must still satisfy the hard rules.

---

## 6 · Topic cues — what to *feature* (not how to lay it out)

| # | Topic | Feature these |
|---|---|---|
| 01 | Scholarship & Funding | the big % / tuition number, who qualifies, deadline |
| 02 | Intake & Deadlines | date in large type, "last call", urgency |
| 03 | CSCA & Exam Prep | exam date, free/prep offer, 2–3 points |
| 04 | Visa Success & Stories | student + proof (letter/visa), name, university |
| 05 | Admission Offers & Letters | offer letter, student, university |
| 06 | University Spotlights | university name, ranking, campus, fee table |
| 07 | Programs & Majors | major name, 2–4 career icons, eligibility |
| 08 | Student Journey & Airport | group/airport moment, city/university, "arrived" |
| 09 | Campus & Student Life | campus/food/lab photo, caption, university tag |
| 10 | Events & Expos | event name, date, time, venue, free entry |
| 11 | News & Society | event title, city, 2–3 big stats |
| 12 | Brand & Consultation | "Book FREE Consultation", trust numbers, consultant |
| 13 | Study in China Info & Tips | the question, 3–5 points, one red highlight |

**AUTO:** infer from TOPIC + INFO when CATEGORY is empty.

---

## 6b · Reference library — real thumbnails from the niche

Index: https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/references/index.json

220 real thumbnails from **ChinaEdu Bangladesh** (120) and **AR Education** (100), grouped into the same 13 categories. Each category lists its samples with direct image URLs.

How to use it:
1. Choose the category that matches the video topic.
2. Fetch **1–3 samples** from that category's `samples` list.
3. Study composition, visual hierarchy, typography and use of colour — then design your own.
4. **Inspiration only** — never copy a logo, a student's face, a name or exact text. Never republish the sample images.
5. Prefer a **different sample each time**; combine ideas from two if useful. The variety rule still applies.

---

## 7 · Photo direction

- Use the provided image **bright and natural** — no dark or heavy tinted grade
- People: face unobstructed and large (≥ 35% of frame height), eye-line in the upper third
- Cut out on white, or place in a rounded/arch frame; never cover the face with text
- If no image: make it type-led — big type, azure shape, simple subject icon
- Crop freely — a tight crop often beats showing the whole photo

---

## 8 · Quality bar — check before delivering

- [ ] 1080 × 1920 px, sharp at 100%
- [ ] Headline readable at 150 px wide; one focal point
- [ ] Nothing critical in bottom 440 px, or right 140 px below y 600
- [ ] Logo present, white tile, not distorted
- [ ] White-dominant, designed with the brand colours, no dark panels
- [ ] Facts exactly from INFO — no invented dates, fees, rankings
- [ ] Composition differs from the previous thumbnail (variety rule)
- [ ] No watermark, no lorem ipsum, no misspelling
- [ ] Delivered as PNG

---

## 9 · Copy-paste prompt

```
You are designing a Facebook Reels thumbnail (1080×1920, 9:16) for GL Education
(GlobLearn Education), a Study-in-China consultancy.

INPUT
TOPIC:    {{topic}}
IMAGE:    {{attach the photo or paste its URL}}
INFO:     {{facts — date, scholarship, university, program, fee, phone}}
CATEGORY: {{01–13, or AUTO}}

STEP 1 — READ THE BRIEF
Fetch and follow:
- Thumbnail brief (MD): https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-system.md
- Thumbnail spec (JSON): https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-thumbnail-spec.json
- Brand colours (JSON): https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/globlearn-brand-colors.json
- Logo: https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/GlobLearn_Education_1024x1024.png

STEP 2 — STUDY REAL SAMPLES
Fetch the reference library:
https://raw.githubusercontent.com/mdarifhasanbadsha/Globlearnedu/main/public/images/references/index.json
- Pick the category that matches TOPIC (use CATEGORY if given, otherwise AUTO).
- Open 2–3 samples from that category's "samples" list and actually analyse them:
  composition and focal point, visual hierarchy, headline style and scale,
  how many words, which colour does what, photo treatment (cut-out, framed, full-bleed),
  badge/seal/CTA treatment, what makes them clickable at small size.
- The samples are INSPIRATION ONLY. Never copy a logo, a student's face, a name
  or exact text, and never republish the sample images.

STEP 3 — DESIGN SOMETHING NEW
Use what you learned, not the layout:
- 1080×1920 (9:16), PNG, sharp at 100%
- white-dominant background · logo blue + China red as the brand colours · gold hairline only
- logo on a white tile (top-left), undistorted, clear space ≥ height of the "G"
- headline readable when 150 px wide · one focal point · 2–3 lines max
- keep text and faces out of the bottom 440 px and the right 140 px icon column
- use INFO exactly — invent no dates, fees, rankings or names
- composition must be new: don't reuse the previous layout — vary photo position,
  headline alignment, background treatment, accent shape, badge placement, info style
- bright, premium, high-detail, crisp — no dark panels, no clutter

STEP 4 — DELIVER
One PNG at 1080×1920 named gl_thumb_<topic-slug>_1080x1920.png
Also tell me: the category you picked and which samples you analysed.
```
