# “No Screen Breaks” — Web App V1 Build Spec (Agent-Ready)

> **Purpose:** This document defines a V1 of a **parent-directed** web application that recommends **screen-free, kid-independent activities** (ages 4–7) without requiring the parent to hand over their phone.  
> **Primary JTBD:** “Give me 5–20 minutes of peace right now.”

---

## 0) Product Principles (non-negotiables)

1. **Parent-directed utility** (not kid-directed entertainment)
   - No kid accounts. No kid chat. No kid-facing UI required.
   - The output is a **Parent Script** the adult can read out loud.

2. **Fast**
   - Time-to-first-activity: **< 2 seconds** after clicking “I need a break”.

3. **Low friction**
   - No login required for core flow.
   - Defaults should work; filters are optional but available.

4. **Safety-first**
   - V1 uses a curated library of activities with constrained fields (no free-form AI generation in core path).
   - Avoid high-risk materials and instructions.

5. **Privacy-minimal**
   - Store only what’s needed for UX (favorites/history), preferably client-side in V1.
   - Avoid collecting personal data about children.

---

## 1) V1 Scope

### Must-have (V1)
- Home page with big CTA: **“I need a break”**
- Filters (parent constraints):
  - Break length: **5 / 10 / 15 / 20** minutes
  - Noise: **Quiet / Normal**
  - Mess: **None / Low / Medium**
  - Location: **Couch / Table / Floor / Bedroom / Outside / Car / Public**
  - (Optional but recommended) “Stay in one room”: Yes/No
- Activity result view:
  - **Parent Script** (1–2 sentences)
  - **Setup** (0–2 steps, max 60 seconds total)
  - **Kid Steps** (3–6 short steps) — for parent to read once
  - **Timer** (counts down for the parent)
  - Buttons: **Swap**, **Favorite**, 👍 **Worked!** / 👎 **Not for us**
- Basic “no repeats” logic using local history
- Favorites list page
- Simple “Scenario Presets” (shortcuts):
  - “I’m on a call” (quiet + low mess + contained)
  - “I’m cooking” (contained + low setup)
  - “In public” (quiet + no mess + no props)
- Content library: **≥ 300 activities** for ages 4–7 (can start with 50–100 and grow fast)

### Nice-to-have (if time)
- Email capture for “Emergency Pack” (lead magnet)
- Print-friendly “activity deck” page (downloadable PDF later)
- Basic search by tag (e.g., “drawing”, “movement”, “sorting”)

### Explicit non-goals (V1)
- User accounts/authentication
- Multi-child profiles
- Smart speaker integration
- AI-generated new activity types in production flow
- Community submissions
- Personalized ad tracking / advanced analytics instrumentation

---

## 2) User Stories & Acceptance Criteria

### Core Flow
**As a parent**, I can press **“I need a break”** and get an activity in <2 seconds.  
**Acceptance:** LCP < 2.5s on mobile, activity returned with required fields.

**As a parent**, I can set constraints (time/mess/noise/location) and results match them.  
**Acceptance:** Returned activity fields must satisfy all selected filters.

**As a parent**, I can hit **Swap** to get another option without repeats.  
**Acceptance:** Swap returns a different activity ID than the last one and not in recent history window (configurable, default last 10).

**As a parent**, I can favorite activities and view them later.  
**Acceptance:** Favorites persist across refresh (localStorage in V1).

**As a parent**, I can thumbs up/down and the app learns my preferences.  
**Acceptance:** 👍 increases future ranking for similar tags; 👎 suppresses that activity (do-not-show).

### Presets
**As a parent**, I can tap “I’m on a call” and get only quiet/contained activities.  
**Acceptance:** Preset applies constraints + a minimum independence rating (>=2).

---

## 3) Information Architecture (Pages)

1. **/** Home
   - Hero + filters + presets + CTA button
2. **/activity** Activity result (or in-page modal)
3. **/favorites** Saved activities
4. **/about** (optional V1) Safety and philosophy
5. **/privacy** (recommended) Minimal privacy policy + contact

> V1 can be a **single-page app** experience with a few routes.

---

## 4) UI Components

### Home
- Header: logo + “Favorites”
- Preset chips: On a call / Cooking / In public
- Filter controls:
  - Duration segmented control: 5/10/15/20
  - Noise toggle: Quiet/Normal
  - Mess segmented: None/Low/Medium
  - Location dropdown or chips
  - Stay-in-one-room checkbox
- Primary button: **I need a break**
- Secondary: “Surprise me” (same as button with defaults)

### Activity Card
- Title
- Badges: duration, mess, noise, location(s), setup time, independence rating
- **Parent Script** (prominent)
- Setup steps (collapsible)
- Kid steps (bullet list)
- “If stuck” fallback prompt(s)
- Timer: start/pause/reset
- Actions: Swap, Favorite, Worked!, Not for us

### Favorites
- List of favorited activity cards
- “Use now” button to load an activity

---

## 5) Content System (Activity Schema)

V1 should use a **curated JSON library**. No AI required to run the app.

### Required fields
```json
{
  "id": "A-QUIET-001",
  "title": "Sock Detective",
  "ages": [4,5,6,7],
  "independence": 2,
  "setup_time_seconds": 30,
  "supported_durations": [5,10,15,20],
  "noise_level": "quiet",
  "mess_level": "low",
  "locations": ["floor","bedroom","couch"],
  "stay_in_one_room_ok": true,
  "materials": ["socks"],
  "parent_script": "Your mission: match all the socks into pairs and line them up like a sock parade.",
  "prep_steps_for_parent": ["Put a small pile of socks on the floor."],
  "kid_steps": [
    "Find two socks that match.",
    "Make a pair and put it in a line.",
    "Keep going until you run out of socks.",
    "Bonus: sort by color."
  ],
  "fallback_if_stuck": ["Start with just 3 pairs, then add more."],
  "tags": ["sorting","stealth-clean","quiet"],
  "safety_flags": ["no-small-items","no-running"]
}
```

### Constraints / validation rules
- `independence` must be **2 or 3** for most V1 results (1 allowed only if explicitly requested later).
- `prep_steps_for_parent` length <= 2 and each step <= 8 words.
- Avoid restricted materials: scissors, heat, small beads/coins, balloons, chemicals.
- Every activity must have:
  - `parent_script`
  - `kid_steps` 3–6
  - at least one of `locations`
  - `noise_level`, `mess_level`, `setup_time_seconds`

---

## 6) Recommendation & “No Repeats” Logic

### Filtering
Given selected constraints, filter activities by:
- duration includes selected duration
- noise_level matches (quiet is strict; normal can include quiet if desired)
- mess_level <= selected threshold (none < low < medium)
- location includes selected location (or “any” if not set)
- if stay-in-one-room: `stay_in_one_room_ok == true`
- independence >= 2

### Ranking (simple scoring)
Score = base + weights:
- +2 if tag matches top-liked tags
- -100 if activity is in “do_not_show” list
- -10 if activity appears in recent history (IDs)
- +1 if “stealth-clean” and user selected “I’m cooking”
Pick highest score; break ties randomly.

### State storage (V1)
Store client-side:
- `recent_history` (last 10 IDs)
- `favorites` (set of IDs)
- `tag_preferences` (counts from 👍/👎)
- `do_not_show` (IDs)

Use `localStorage` keys with a version prefix.

---

## 7) Monetization (V1: Free + Ads) — Safe Defaults

Because the product involves children in the household, keep the experience **parent-directed** and ads conservative.

### V1 ad approach
- Use **contextual / non-personalized** ads only at first.
- Place ads **away from the main CTA** and never between “Break Button” and activity instructions.
- Suggested placements:
  - 1 banner below activity card
  - 1 banner on favorites page

### Privacy & compliance basics (implementation)
- Add `/privacy` page with:
  - what data is stored (localStorage only, in V1)
  - analytics approach (minimal)
  - contact email
- If using cookies beyond essential, implement a consent banner.
- Avoid collecting names, birthdays, precise locations, or identifiers about kids.

> If ad networks require special handling for underage contexts, implement the strictest setting (non-personalized / limited tracking) until legal review.

---

## 8) Technical Stack (Recommended)

### Frontend
- **Next.js (App Router)** + TypeScript
- Tailwind CSS (optional) or simple CSS modules
- Host on **Vercel** (fast deploys)

### Data
- V1: Activities stored as `activities.json` in repo, loaded at build time.
- Optionally, serve from `/public/activities.json` for easy updates.

### Optional backend (defer)
Not required for V1. If email capture needed:
- Use a serverless endpoint (`/api/subscribe`) + provider:
  - Buttondown / Mailchimp / ConvertKit / Beehiiv

### Analytics
- Lightweight: Plausible or simple event logging (or Vercel analytics)
- Track only:
  - break_button_click
  - activity_view
  - swap
  - favorite
  - thumbs_up/down
  - preset_used

### Error monitoring
- Sentry (optional)

---

## 9) Repo Structure (Suggested)

```
/app
  /page.tsx                 # Home
  /activity/page.tsx        # Optional route or modal
  /favorites/page.tsx
  /privacy/page.tsx
/components
  Filters.tsx
  Presets.tsx
  ActivityCard.tsx
  Timer.tsx
  Header.tsx
/lib
  activities.ts             # load + validate
  recommend.ts              # filtering + ranking
  storage.ts                # localStorage wrapper
/public
  activities.json           # content library
```

---

## 10) Implementation Steps (Build Plan)

1. **Create activity schema + validator**
   - Runtime validation (zod) for `activities.json` at build/startup.
2. **Build Home + Filters + Presets**
3. **Implement recommender**
   - filter → score → pick
4. **Activity Card + Timer**
5. **Favorites + storage**
6. **Thumbs up/down**
   - update `tag_preferences` + `do_not_show`
7. **Basic ads placement** (optional)
8. **Privacy page + minimal analytics**
9. **QA pass**
   - mobile usability
   - constraints respected
   - no repeats

---

## 11) QA Checklist

- ✅ Activity returned always includes `parent_script`, `kid_steps`, and correct labels.
- ✅ “Swap” does not repeat the last activity; avoids recent_history window.
- ✅ Presets force stricter filters.
- ✅ Works on mobile Safari/Chrome.
- ✅ No login required; favorites persist via localStorage.
- ✅ No kid data collected.
- ✅ Ads do not interrupt core flow.

---

## 12) Seed Content Requirements

For V1 launch:
- Minimum: **100 activities**
- Target: **300+** within first iteration
- Distribution goals:
  - 40% zero-material
  - 40% paper/toy-only
  - 20% minimal household setup (<= 60 seconds)
- Ensure coverage across:
  - quiet / normal
  - mess none / low
  - all durations
  - all locations, especially “public” and “car”

---

## 13) Future Extensions (Post-V1)

- Accounts + cross-device sync
- Multiple kid profiles and sibling mode
- Speaker integration for audio “missions”
- AI-assisted **variant generation** inside strict templates
- Sponsorship modules and affiliate bundles (“Emergency Pack”)
- Downloadable print packs

---

## Appendix A — Preset Definitions (V1)

- **On a call**
  - noise=quiet, mess=none/low, stay_in_one_room=true, independence>=2, setup<=30s
- **Cooking**
  - mess<=low, stay_in_one_room=true, setup<=60s, include tag `stealth-clean` boost
- **In public**
  - noise=quiet, mess=none, materials=["none"], locations include `public` or `car`

---

## Appendix B — Minimal Copy (UI text)

- CTA button: **I need a break**
- Subheader: “Screen-free missions your kid can do mostly alone.”
- Swap: “Not this one”
- Thumbs up: “Worked!”
- Thumbs down: “Not for us”
- Timer label: “Check-in timer”

---

**End of V1 spec**
