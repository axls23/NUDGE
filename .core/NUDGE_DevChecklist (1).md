# NUDGE — Internal Development Checklist
### 2-Hour Hackathon Build Plan

> **Strategy:** Ship a working loop, not all features. One great demo > five half-built screens.
> **Non-negotiables:** Craving Decoder (AI wow moment) + City Builder (visual hook) + 5-Min Pause (behavioral hook).

---

## ⏱️ Time Budget

| Phase | Time | Deliverable |
|---|---|---|
| 0 — Setup | 0:00–0:15 | Repo + boilerplate + API key wired |
| 1 — Core AI | 0:15–0:45 | Craving Decoder working end-to-end |
| 2 — Behavioral | 0:45–1:10 | 5-Minute Pause UI + one mini-game |
| 3 — City Builder | 1:10–1:40 | SVG city, buildings tied to actions |
| 4 — Polish + Demo | 1:40–2:00 | Pre-loaded state, demo script rehearsed |

---

## Phase 0 — Setup (0:00–0:15)

- [ ] `npx create-react-app nudge` OR `npm create vite@latest nudge -- --template react`
- [ ] Install Tailwind CSS (`npm install -D tailwindcss postcss autoprefixer`)
- [ ] Install `lucide-react` for icons
- [ ] Create `.env` with `REACT_APP_ANTHROPIC_KEY=...`
- [ ] Create folder structure:
  ```
  /src
    /components
      CravingDecoder.jsx
      PauseGame.jsx
      CityView.jsx
      SocialShield.jsx
      MoodLogger.jsx
    /lib
      anthropic.js     ← API wrapper
      storage.js       ← localStorage helpers
      cityEngine.js    ← city state logic
    App.jsx
    data/cityBuildings.js
  ```
- [ ] Wire up basic routing (React state-based tabs, no react-router needed)
- [ ] Confirm API key works with a one-line test call

---

## Phase 1 — Craving Decoder (0:15–0:45)

### API Layer (`/lib/anthropic.js`)
- [ ] Create `decodeCraving(cravingText)` function
- [ ] System prompt: force JSON output only — no preamble
  ```
  You are a nutritional behavioral scientist. Given a food craving, return ONLY a JSON object:
  {
    "rootCause": "short explanation of why the body craves this",
    "swap": "specific healthier alternative that satisfies the same need",
    "scienceNote": "one sentence of relevant science",
    "satisfactionScore": 1-10
  }
  No markdown, no backticks, just raw JSON.
  ```
- [ ] Parse response, handle JSON errors gracefully
- [ ] Add loading state (min 800ms fake delay so it feels like it's thinking)

### UI (`CravingDecoder.jsx`)
- [ ] Large text input: "What are you craving right now?"
- [ ] "Decode it" button with loading spinner
- [ ] Result card with 4 sections: Root Cause / Swap / Science / Score
- [ ] Two action buttons after result: "Start 5-Min Pause" | "I'll go for the swap"
- [ ] "I ate it anyway" button (leads to Recovery Quest, not shame)
- [ ] Store craving + outcome in localStorage on action tap

### Pre-load for Demo
- [ ] Have one pre-decoded result cached so demo works even if API is slow

---

## Phase 2 — 5-Minute Pause (0:45–1:10)

### Timer Logic
- [ ] `useState` countdown from 300 seconds (5 min)
- [ ] Auto-progress bar UI
- [ ] On timer end: show "Check in — did the craving pass?"

### Mini-Game: Breathe & Build (build this one first, it's simplest)
- [ ] SVG circle that expands (4s inhale) → holds → contracts (8s exhale)
- [ ] Text instruction synced to phase: "Breathe in… Hold… Release…"
- [ ] After 3 cycles, award 1 "brick" toward city (show visual)

### Mini-Game: Craving Trivia (build if time allows)
- [ ] 3 hardcoded questions (don't fetch — no time)
- [ ] Example: "What nutrient does your body crave when you want chocolate?"
- [ ] Wrong answer = funny fact, not judgment
- [ ] Award XP regardless of right/wrong (learning, not quiz)

### Check-In Screen
- [ ] "Did the craving pass?" → Yes / Mostly / I ate it anyway
- [ ] All three paths lead to city update (no shame path)
- [ ] "I ate it anyway" → trigger Recovery Quest modal

### Recovery Quest Modal
- [ ] Title: "No streak broken — just a Recovery Quest unlocked"
- [ ] Show 3 small tasks: drink water now / log your mood / try the swap next time
- [ ] Completing any 1 of 3 = "quest done" (low bar is the point)

---

## Phase 3 — City Builder (1:10–1:40)

### Data Structure (`/data/cityBuildings.js`)
- [ ] Define 8–10 building types as SVG components or SVG paths
  ```js
  export const BUILDINGS = {
    market: { svg: '...', trigger: 'craving_decoded', label: 'Market Stall' },
    tower:  { svg: '...', trigger: 'pause_completed', label: 'Resilience Tower' },
    park:   { svg: '...', trigger: 'mood_logged',     label: 'Green Park' },
    ...
  }
  ```
- [ ] City state: array of `{ buildingType, position, earnedAt }`

### City Engine (`/lib/cityEngine.js`)
- [ ] `addBuilding(type)` → add to city state, save to localStorage
- [ ] `getCityLevel()` → returns 1–5 based on building count
- [ ] `getSeason()` → spring (1-5 buildings) → summer (6-12) → thriving (13+)
- [ ] `getWeatherState()` → derives weather from `stormLevel` + `lastEngagementTimestamp`
  ```js
  // weatherState logic
  stormLevel 0 + recent engagement  → "golden"
  stormLevel 0                       → "sunny"
  stormLevel 1                       → "cloudy"
  stormLevel 2                       → "rainy"
  stormLevel 3+                      → "stormy"
  recoveryQuestActive                → "storm-eye"
  recoveryQuestJustCompleted         → "rainbow"  (resets to sunny after 30s)
  ```
- [ ] `incrementStorm()` → called on app open when `missedDays >= 1`. Max stormLevel: 4
- [ ] `decrementStorm()` → called on any healthy action (craving decoded, pause done, swap taken)
- [ ] `triggerRecovery()` → sets state to `"storm-eye"`, unlocks Recovery Quest
- [ ] `completeRecovery()` → sets state to `"rainbow"`, resets missedDays to 0, resets stormLevel to 0
- [ ] `getMissedDays()` → diff between `lastEngagementTimestamp` and now in days

### CityView Component
- [ ] SVG canvas (600×300 viewBox)
- [ ] Sky background layer — driven by `weatherState` from cityEngine:
  - `"golden"` → warm amber/orange gradient, rays of light effect
  - `"sunny"` → soft blue, white fluffy cloud shapes
  - `"cloudy"` → grey-blue gradient, dark cloud SVGs drifting in
  - `"rainy"` → dark grey sky, animated rain line elements (CSS keyframes)
  - `"stormy"` → near-black sky, SVG lightning bolt flash (CSS opacity keyframe), buildings visually dim (opacity 0.7), stalls show closed flaps
  - `"storm-eye"` → dark gradient split by a single amber beam of light breaking through center
  - `"rainbow"` → transitioning back to blue, multi-arc SVG rainbow, buildings brighten back up
- [ ] Ground line
- [ ] Render buildings from state, positioned procedurally left-to-right
- [ ] Storm damage state: in `"stormy"` weather, buildings tilt slightly (CSS rotate ±2deg), one building shows a broken-window variant
- [ ] New building: animate in with CSS scale transition
- [ ] Show city level + weather state label (e.g. "Level 2 · Storm Warning")
- [ ] Empty state: show 1 placeholder "ghost" building — "Complete your first craving decode to build here"

### Connecting Actions to City
- [ ] On craving decoded → `addBuilding('market')` + `decrementStorm()`
- [ ] On pause completed → `addBuilding('tower')` + `decrementStorm()`
- [ ] On mood logged → `addBuilding('park')` + `decrementStorm()`
- [ ] On social shield used → `addBuilding('community')` + `decrementStorm()`
- [ ] On "I ate it anyway" → `incrementStorm()` → if stormLevel >= 3 → `triggerRecovery()`
- [ ] On app open → check `getMissedDays()` → if >= 1, call `incrementStorm()` silently
- [ ] On recovery quest complete → `completeRecovery()` → play rainbow sequence (30s) → revert to sunny

### Pre-load for Demo
- [ ] Pre-seed city with 4–5 buildings + weatherState `"sunny"` in localStorage
- [ ] Add a `simulateStorm()` dev-only button (hidden in corner, or keyboard shortcut) that sets stormLevel to 3 instantly — for live demo of storm sequence
- [ ] Add a `simulateRecovery()` shortcut to trigger rainbow sequence after storm demo

---

## Phase 4 — Polish & Demo Prep (1:40–2:00)

### Navigation
- [ ] Bottom tab bar: Craving | Pause | City | Social
- [ ] Active tab indicator
- [ ] No page reloads — single SPA

### Visual Polish (quick wins)
- [ ] Consistent color palette: greens + warm neutrals (avoid medical blue)
- [ ] Rounded cards, generous padding
- [ ] One consistent font (Inter or system-ui)
- [ ] Emoji used purposefully (not decoratively)
- [ ] All loading states covered (no blank screens mid-demo)

### Demo Data Prep
- [ ] Pre-seed localStorage with:
  - 5 city buildings
  - 2 past craving logs
  - 1 mood log
- [ ] Have Craving Decoder test input ready to paste: "I really want something salty and crunchy"
- [ ] Have Social Shield test input ready: "Dinner at Pizza Hut with friends"
- [ ] Know exactly which buttons to click in what order

### Fallbacks
- [ ] If API fails: show cached craving response (pre-baked JSON for demo)
- [ ] If city SVG glitches: have a screenshot fallback in slides

### Final Checks
- [ ] App runs on `localhost:3000` without errors
- [ ] No console errors visible in browser
- [ ] Works on both laptop screen AND projected (test at 1280px wide)
- [ ] Rehearse demo flow 2× — aim for under 90 seconds

---

## 🚨 Cut List (things to skip if behind schedule)

| Feature | Cut if… | Minimal version |
|---|---|---|
| Craving Trivia game | Behind in Phase 2 | Just do Breathe & Build |
| Mood Logger screen | Behind in Phase 3 | Hardcode mood in demo |
| Social Shield screen | Behind in Phase 3 | Mention in pitch, don't demo |
| Swap Duel / multiplayer | Always cut for hackathon | Mention as roadmap in slides |
| Pattern insights | Always cut | Mention as "coming soon" |
| Storm lightning animation | If weather layer takes long | Static dark sky + dimmed buildings is enough |
| Rainbow sequence | If short on time | Just snap back to sunny, no animation |
| Storm-eye beam of light | If short on time | Plain dark sky with "Recovery Quest active" label |
| Push notifications | Always cut for hackathon | Show notification copy in slides instead |

---

## 🧪 API Prompt Templates

### Craving Decoder
```
System: You are a nutritional behavioral scientist. Respond ONLY with valid JSON. No markdown.

User: I'm craving: {userInput}

Expected JSON:
{
  "rootCause": "...",
  "swap": "...",
  "scienceNote": "...",
  "satisfactionScore": 7
}
```

### Social Shield (stretch, Phase 4 if time)
```
System: You are a health coach specializing in social eating situations.
Respond ONLY with valid JSON. No markdown.

User: I'm going to: {venue/situation}

Expected JSON:
{
  "stealthPicks": ["item 1", "item 2"],
  "socialScript": "...",
  "strategy": "..."
}
```

---

## 📁 Key File Reference

| File | Purpose |
|---|---|
| `src/lib/anthropic.js` | All Claude API calls |
| `src/lib/storage.js` | localStorage read/write helpers |
| `src/lib/cityEngine.js` | City state management |
| `src/data/cityBuildings.js` | Building definitions + SVG |
| `src/components/CravingDecoder.jsx` | Feature #1 — AI craving decode |
| `src/components/PauseGame.jsx` | Feature #2 — 5-min distraction |
| `src/components/CityView.jsx` | Feature #3 — City builder visual |
| `src/components/SocialShield.jsx` | Feature #4 — (stretch) |
| `src/App.jsx` | Root app + tab navigation |

---

## 🏁 Definition of "Done" for Hackathon

- [x] User can type a craving → get AI-decoded response with swap suggestion
- [x] User can start 5-Minute Pause → complete breathing game → city weather improves
- [x] City visually reacts to behaviour — sunny when healthy, stormy when ignored
- [x] Storm builds slowly across missed days, not as instant punishment
- [x] "I ate it anyway" leads to Recovery Quest → storm-eye → rainbow → back to sunny
- [x] Demo can be run in < 2 minutes without errors, including live storm sequence

*Everything else is a feature. This is the product.*
