# Project Design & Content Standards

These core rules apply across the entire project for all copy, UI components, and design work:

## 1. No Eyebrows
- Do not use eyebrow badges, floating pill badges, or micro-labels above titles or headings (e.g., `<div className="... rounded-full ...">BADGE</div>`).
- Section headers and cards must lead directly with their clear, primary headline.

## 2. No Em Dashes or En Dashes
- Strictly avoid em dashes (`—`) and en dashes (`–`) anywhere in user-facing copy or UI text.
- Use standard hyphens (`-`), colons (`:`), or rewrite the sentence naturally.

## 3. No Double Slashes (`//`)
- Never use `//` as a separator, visual accent, or delimiter in UI copy or titles.
- Write clean, professional dividers or separate into clean sentences.

## 4. Professional Copy: Plain Business English, Zero Tech Jargon
- Never use developer or engineering jargon (avoid terms like "CAPI server-side payloads", "telemetry", "latency degradation", "pipeline architecture", etc.).
- Always frame features in terms of practical business outcomes: recapturing lost revenue, speed to lead, higher close rates, and customer experience.

## 5. Never Frame AI as Replacing Human Workers
- Avoid claiming that AI replaces employees, cuts full-time human jobs, or is "cheaper than humans".
- Focus purely on solving business pain points: answering calls after hours or when lines are busy, eliminating missed voicemail leads, and instantly booking appointments 24/7.

## 6. Typography: Minimum 17px on Text Cards
- Text on cards must never be smaller than 17px (`text-[17px]` minimum).
- Avoid `text-xs`, `text-sm`, or `text-base` (16px) on cards. All card descriptions, metrics, badges, and labels must be legible and comfortable to read.

## 7. No Text or Number Clipping
- Ensure spacious card and column layouts so large currency values (e.g., `+$1,883,316 / yr`) and metrics never clip boundaries or break awkwardly across lines.

## 8. Mandatory Humanization & Anti-Robot Verification
- Any type of content—whether it be social media posts, captions, emails, newsletters, marketing copy, ad copy, verbal phone scripts, or any spoken/written customer contact—MUST be run through and validated against the `humanizer` skill.
- Confirm that the content is scanned and verified to not sound like an AI robot:
  - Eliminate staged openers (e.g., "In today's fast-paced world...", "When it comes to...").
  - Eliminate unearned "not-X-but-Y" contrasts and synthetic dramatic cadence.
  - Eliminate forced triads (rule-of-three phrasing) and generic bullet formatting.
  - Eliminate excessive dashes (em dashes `—` and en dashes `–` are strictly forbidden per Rule 2).
  - Eliminate inflated claims, buzzwords, filler words, and robotic bold labels on every line.
- Content must read with a natural human voice, rhythm, and tone, while strictly retaining all facts, metrics, and core messaging.
