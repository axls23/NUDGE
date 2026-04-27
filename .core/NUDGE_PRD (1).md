# NUDGE — Behavioral Food Intelligence App
### Product Requirements Document · Hackathon Edition

---

## 🧠 The Core Insight

> **Every other team will build a calorie tracker with points and badges.**
> NUDGE wins by doing the opposite: *it doesn't track what you already ate — it intercepts you before you make a bad choice.*

Most food apps are **reactive** (log, regret, repeat). NUDGE is **proactive** — it uses behavioral science, contextual signals, and AI to create micro-interventions at the moment of temptation.

---

## 1. Problem Statement

People know what healthy food is. The problem isn't knowledge — it's *behavioral friction*:
- Cravings feel urgent and non-negotiable
- Bad eating is often contextual (stress, boredom, social pressure)
- Generic advice ("eat more greens") has zero personalization
- Existing apps make you feel guilty *after* the fact

**Core job to be done:** Help users pause, decode their craving, and make a slightly better choice — in under 60 seconds.

---

## 2. Target User

**Primary:** Busy 22–35 year olds who want to eat better but consistently cave under stress, boredom, or social situations. They've tried MyFitnessPal and stopped logging after 3 days.

**Psychographic:** Values autonomy, hates being lectured, responds well to data about *themselves*, gamified by progress more than perfection.

---

## 3. Unique Value Proposition

| Generic App Does | NUDGE Does |
|---|---|
| Log past meals | Intercept before the bad choice |
| Count calories | Decode the craving's root cause |
| Give generic nutrition tips | Surface YOUR personal food-mood patterns |
| Punish broken streaks | Convert failure into a "Recovery Quest" |
| Show you a points total | Let you build a living city that *reacts* to your behaviour in real time |

**The Pitch (10 seconds):** *"NUDGE is a craving whisperer. You type what you want to eat. NUDGE tells you why your body actually wants it — and gives you a better way to satisfy it."*

---

## 4. Core Feature Set

### 4.1 🔍 The Craving Decoder *(Killer Feature — AI-Powered)*

**What it is:** The user inputs a craving in natural language. The AI returns:
- The likely nutritional/emotional root cause
- A "swap" that satisfies the same need healthier
- A confidence score + short science note

**Example:**
```
User types: "I really want chips and salty snacks"

NUDGE responds:
  Root cause: Likely sodium/electrolyte imbalance or stress cortisol spike
  Satisfying swap: Edamame with sea salt, or a small handful of roasted nuts
  Why it works: Same crunch texture + sodium hit, with protein that actually fills you
  Science note: Salty cravings often spike under stress due to adrenal activity
```

**Why it's unique:** No app decodes the *why* behind a craving with context-aware AI in real time. It treats the user as intelligent, not irresponsible.

**Tech:** Claude API with a structured prompt. Input: craving text. Output: JSON with `rootCause`, `swap`, `scienceNote`, `satisfactionScore`.

---

### 4.2 ⏱️ The 5-Minute Pause *(Behavioral Science Core)*

**What it is:** When a user logs a temptation, NUDGE offers a 5-minute gamified distraction instead of willpower advice. Research shows most cravings pass within 3–5 minutes if attention is redirected.

**The Pause Mini-Games (3 options, user picks):**
1. **Breathe & Build** — Paced breathing exercise (4-7-8) that also earns in-game "bricks" for the city
2. **Craving Trivia** — 3 quick food science questions. Wrong answers are funny, not shaming
3. **Swap Commit** — Visualize eating the swap instead. Quick guided imagery (30 seconds). Then tap "I'll try the swap"

**After 5 minutes:** A check-in. "Did the craving pass, or did you go for it?" — both answers are accepted without judgment.

**Why it's unique:** No food app uses time + distraction as the primary intervention mechanic. Most apps just say "drink water." This is grounded in urge surfing (ACT therapy) and craving extinction research.

---

### 4.3 📊 Food-Mood Correlation Engine *(Personalization Over Time)*

**What it is:** After eating (or after completing a 5-Minute Pause), users log mood in 2 taps (emoji scale, 5 options). Over time, NUDGE surfaces patterns:

- "You feel sluggish 80% of the time after lunch on weekdays. Your common lunch: rice + curry."
- "Your mood peaks after breakfast when you've had protein."
- "Tuesday afternoons are your highest-craving window."

**This data is *yours*, not generic.** The insight isn't "eat protein" — it's "YOUR data says protein at lunch makes you 3x more focused."

**Anti-Pattern Alerts:** When NUDGE detects a recurring bad pattern (e.g., junk food every Friday evening), it sends a *proactive* nudge at 5:30pm Friday before the habit fires.

**Why it's unique:** Personalized behavioral pattern recognition — not population-level dietary advice. This is the "Moneyball" approach to eating.

---

### 4.4 🗺️ Social Eating Shield *(Situational Awareness)*

**What it is:** Before going to a restaurant or social event, the user types where they're going. NUDGE:
1. Generates a "stealth strategy" — 2–3 menu items that are healthy but won't make you feel like the difficult person
2. Gives a social script for declining food without explanations
3. Pre-commits them to a choice (decision fatigue research: pre-committed choices are 40% more likely to be followed)

**Example:**
```
"Going to Barbeque Nation with colleagues"

NUDGE responds:
  Your stealth picks: Grilled fish (not battered), kebab platter without the bread,
  raita instead of creamy dip
  Social script: "I'm pacing myself for the main course" — nobody questions this
  Pre-commit: Tap to lock in your pick before you arrive
```

**Why it's unique:** Every app assumes you're eating at home alone. Most bad choices happen in social contexts. This is the first feature built for that reality.

---

### 4.5 🏗️ City Builder Gamification *(The Living City)*

**Core concept:** The city is not a score tracker. It is a **living emotional mirror** of your craving behaviour right now. Control your cravings → the city flourishes. Ignore NUDGE and cave repeatedly → a violent storm builds over it.

The city doesn't record your past. It *reacts to your present state in real time.* That creates stakes, urgency, and genuine emotional investment that no badge system ever could.

**Weather-as-Craving-State System:**

| Your Behaviour | City Weather State |
|---|---|
| Actively decoding + swapping | Golden hour — warm light, market busy, birds, fountains running |
| Pauses completed consistently | Sunny, clear sky, flowers blooming, gentle breeze |
| Neutral, occasional slips | Clouds gather at the horizon, wind picks up |
| Ignoring app, repeated give-ins | Dark sky, rain starts, market stalls empty, windows dim |
| Full craving spiral, no engagement | Violent storm — lightning, buildings shaking, stalls blown over |
| Recovery Quest triggered | Storm eye — eerie calm, single beam of light breaking through clouds |
| Recovery Quest completed | Rainbow emerges, storm rolls back, city brighter than before |

**Building Actions (unchanged — city still grows):**
| Action | City Outcome |
|---|---|
| Craving decoded | A market stall appears |
| 5-Minute Pause completed | A resilience tower is built |
| Mood logged | City gets a park |
| Social Shield used | A community center unlocks |
| 3-day swap streak | A new district opens |
| Recovery Quest completed | Storm-damaged building is repaired + rainbow |

**The Storm Build Mechanic:** Punishment is never instant. The storm builds slowly — one missed day adds a cloud, two days add wind, three days of unchecked cravings trigger the full storm. Multiple re-entry points before it feels dire. This prevents rage-quit.

**Why the storm works psychologically:** The storm is *cinematic*, not shameful. It doesn't say "YOU FAILED." It shows your city under siege and hands you a way to fight back. The emotional register is *protective instinct*, not guilt — a far stronger motivational driver. Users will open the app to save their city the way they watered their Tamagotchi at 2am.

**Push Notifications (storm-aware):**
- *"Clouds are gathering over your city… a craving storm is building."*
- *"Your market stall has gone dark. It's been 2 days."*
- *"Lightning struck the Resilience Tower. Open NUDGE to start repairs."*
- *"The storm is passing. One more swap and the sun breaks through."*

**The Forgiveness Mechanic:** There are no broken streaks. A bad day triggers a "Recovery Quest" — 3 small healthy actions that complete the storm-eye state and begin the rainbow sequence. Failure becomes re-engagement, not exit.

**Why it's unique:** This is the only food app where the gamification layer has *narrative tension*. The city doesn't just grow — it suffers, survives, and recovers alongside the user. That's closer to a living game than a wellness tracker.

---

### 4.6 ⚔️ Swap Duel *(Social + Competitive)*

**What it is:** Challenge a friend to a 7-day "Swap Duel." Both players make healthy swaps from their Craving Decoder. Winner is whoever made more swaps — *not* who ate "better" by some absolute standard.

**Why it works:** Relative improvement, not perfection. Someone who goes from 0 to 3 swaps beats someone who had 8 swaps but usually does 10. This makes it fair across all starting fitness levels.

**Shared City:** Both players contribute to a shared "Duel City" — visible to both. Competitive but collaborative.

---

## 5. What NUDGE Deliberately Does NOT Do

- ❌ Count calories
- ❌ Show weight on a scale
- ❌ Judge specific foods as "good" or "bad"
- ❌ Break streaks for a single bad day
- ❌ Give population-level generic advice
- ❌ Require meal logging

These omissions are intentional and part of the pitch. NUDGE respects that food relationships are complex.

---

## 6. User Flow (MVP, Hackathon Scope)

```
App Open
    │
    ├── [I have a craving] ──► Craving Decoder ──► Swap Suggestion
    │                                                   │
    │                                          [Start 5-Min Pause?]
    │                                                   │
    │                                          Mini-game selection
    │                                                   │
    │                                          Craving check-in
    │                                                   │
    │                                          City update + XP
    │
    ├── [Going out to eat] ──► Social Shield ──► Pre-commit pick
    │
    ├── [Log my mood] ──► 2-tap emoji ──► Pattern insight (if enough data)
    │
    └── [My City] ──► City view ──► Duel invite
```

---

## 7. Technical Architecture (Hackathon Build)

### Frontend
- **React** single-page app
- **Tailwind CSS** for styling
- City builder: SVG-based, procedurally assembled from components
- Animations: CSS transitions (no heavy libraries)

### AI Layer
- **Anthropic Claude API** — Craving Decoder + Social Shield generator
- Prompt engineering for JSON-structured outputs
- Client-side call (no backend needed for hackathon)

### State Management
- **localStorage** for MVP persistence (user city state, mood logs, craving history)
- Simple JSON schema — no database for hackathon

### Data Model (Simplified)
```json
{
  "user": { "name": "", "cityLevel": 1, "totalSwaps": 0 },
  "city": {
    "buildings": [...],
    "season": "spring",
    "weatherState": "sunny",
    "stormLevel": 0,
    "lastEngagementTimestamp": "",
    "missedDays": 0
  },
  "cravings": [{ "input": "", "swap": "", "outcome": "", "timestamp": "" }],
  "moods": [{ "score": "1-5", "mealContext": "", "timestamp": "" }],
  "patterns": { "highCravingWindows": [], "moodFoodCorrelations": [] }
}
```

**Weather state values:** `"golden"` | `"sunny"` | `"cloudy"` | `"rainy"` | `"stormy"` | `"storm-eye"` | `"rainbow"`

**Storm level** (0–4): increments each day without engagement, decrements on healthy actions. Storm triggers at level 3+.

---

## 8. Implementation Plans

---

### 8.1 🃏 Swap Card Generation System

Swap cards are the primary output surface of the Craving Decoder. They need to feel personal, scientific, and collectible — not generic nutrition tips.

**Card Anatomy:**

Each card is a structured React component rendered from a Claude API JSON response. The card has five layers:

```
┌─────────────────────────────────────┐
│  [Category Tag]    [Craving Input]  │  ← header: auto-classified craving type
│─────────────────────────────────────│
│  ROOT CAUSE                         │  ← why your body wants this
│  "Likely stress cortisol spike..."  │
│─────────────────────────────────────│
│  [Food Illustration]  YOUR SWAP     │  ← the healthier redirect
│                       "Edamame..."  │
│─────────────────────────────────────│
│  SCIENCE NOTE (italic, smaller)     │  ← one credible sentence
│─────────────────────────────────────│
│  🍃🍃🍃🍃○  Satisfaction Score      │  ← how well this swap actually works
└─────────────────────────────────────┘
```

**Category Classification (auto-tagged by AI):**

The Claude prompt also returns a `cravingCategory` field that drives the card's accent color and icon:

| Category | Trigger Signal | Card Accent | Icon |
|---|---|---|---|
| `stress` | salty, crunchy, comfort food | Terracotta `#C25B3F` | ⚡ |
| `energy` | sugar, caffeine, carbs | Amber `#E8A838` | 🔋 |
| `nutritional` | specific food (chocolate, red meat) | Forest green `#3D7A5F` | 🧬 |
| `emotional` | "I deserve this", boredom language | Warm purple `#7B5EA7` | 💜 |
| `social` | "everyone is eating", party context | Sky blue `#4A9BB5` | 👥 |

**Food Illustration Generation:**

For each swap suggestion, a matching hand-drawn style illustration is selected from a pre-built asset library of ~30 common swap foods (edamame, dark chocolate, almonds, fruit, yoghurt, etc.). The Claude API response includes a `swapFoodKey` field (e.g. `"edamame"`, `"dark_chocolate"`) that maps to a local SVG asset. No image generation needed — a fixed illustrated set covers 90% of common swaps.

**Card Persistence — The Swap Library:**

Every accepted card is saved to localStorage as a collectible. Users can browse their personal Swap Library — a card stack view of every craving they've decoded and every swap they've tried. Cards that were actually followed (outcome: `"swapped"`) get a green "Tried it ✓" stamp. Cards ignored still stay — they're your history, not just your wins.

**Sharing:**

Cards are shareable as a generated image (use `html2canvas` on the card component). Tapping "Share this swap" renders the card to a PNG with the NUDGE logo watermark — shareable directly to WhatsApp or Instagram Stories.

**Updated Claude API Prompt:**
```json
System: You are a nutritional behavioral scientist. Return ONLY valid JSON.

{
  "rootCause": "...",
  "swap": "specific food name and preparation",
  "swapFoodKey": "edamame | dark_chocolate | almonds | ...",
  "cravingCategory": "stress | energy | nutritional | emotional | social",
  "scienceNote": "one sentence",
  "satisfactionScore": 1-10,
  "quickWin": "one thing they can do in the next 60 seconds"
}
```

The `quickWin` field is a new addition — a micro-action that takes under 60 seconds (e.g. "drink a glass of cold water and wait 3 minutes") that bridges the gap between decoding the craving and acting on the swap.

---

### 8.2 🏙️ Static SVG → Reactive 3D City

The Stitch design establishes the visual language — illustrated, warm, game-like. The implementation plan below converts that flat design into a reactive 3D city that responds to the user's craving behaviour in real time.

**Approach: Isometric Low-Poly 3D using Three.js**

Full 3D rendering without the complexity of realistic assets. Isometric perspective gives the "game city" feel while keeping assets simple enough to build in a hackathon.

**Three.js Scene Setup:**

```javascript
// Core scene structure
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(...); // isometric = orthographic
camera.position.set(10, 10, 10);
camera.lookAt(0, 0, 0);

// Ambient + directional light — changes with weather state
const ambientLight = new THREE.AmbientLight(0xfff5e0, weatherLightIntensity);
const sunLight = new THREE.DirectionalLight(0xffd700, 1.2); // golden hour
```

**Building Generation:**

Each building is a low-poly box geometry with a flat-color material. Buildings are defined as data, not 3D models — no asset loading required:

```javascript
const buildingTypes = {
  market:    { w: 1.2, h: 0.8, d: 1.0, color: 0xE8A838, roofColor: 0xC25B3F },
  tower:     { w: 0.8, h: 2.5, d: 0.8, color: 0x8B9E6E, roofColor: 0x5A7A4A },
  park:      { w: 2.0, h: 0.1, d: 2.0, color: 0x4A8C5C }, // flat green plane
  community: { w: 2.0, h: 1.2, d: 1.5, color: 0xD4956A, roofColor: 0x9B6B4A },
}

function spawnBuilding(type, gridPosition) {
  const spec = buildingTypes[type];
  const geo = new THREE.BoxGeometry(spec.w, spec.h, spec.d);
  const mat = new THREE.MeshLambertMaterial({ color: spec.color });
  const mesh = new THREE.Mesh(geo, mat);
  // Animate in: scale from 0 → 1 on Y axis over 600ms
  mesh.scale.y = 0;
  animateScale(mesh, { y: 1 }, 600);
  scene.add(mesh);
}
```

**Weather Reactivity Layer:**

Weather state drives four visual variables simultaneously — no manual per-state art needed:

| Variable | Golden | Sunny | Cloudy | Rainy | Stormy |
|---|---|---|---|---|---|
| `ambientLight.intensity` | 1.4 | 1.0 | 0.6 | 0.4 | 0.2 |
| `ambientLight.color` | `0xFFD580` | `0xFFF5E0` | `0xB0B8C8` | `0x8090A8` | `0x404858` |
| `fog.density` | 0 | 0 | 0.02 | 0.05 | 0.1 |
| Building `opacity` | 1.0 | 1.0 | 0.9 | 0.75 | 0.6 |

Weather transitions use `TWEEN.js` (tiny, ~5kb) to smoothly interpolate all variables over 2000ms — so the storm doesn't snap in, it rolls in.

**Particle Systems for Weather:**

Rain and storm effects use Three.js `Points` geometry — thousands of tiny vertices falling:

```javascript
function createRain(intensity) {
  const count = intensity * 500; // rainy=1000, stormy=3000
  const positions = new Float32Array(count * 3);
  // Scatter randomly above the city, animate falling on Y axis
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const rainMat = new THREE.PointsMaterial({ color: 0xAAAACC, size: 0.03 });
  return new THREE.Points(rainGeo, rainMat);
}
```

Lightning: a brief `DirectionalLight` intensity spike (0.2 → 3.0 → 0.2) over 150ms, repeated randomly every 4–8 seconds in stormy state.

Rainbow: a `TorusGeometry` arc (half-torus) with a `MeshBasicMaterial` using vertex colors — ROYGBIV mapped across the arc vertices.

**Camera Behaviour:**

- Idle: slow auto-rotate around the city (0.001 rad/frame) — the city always feels alive
- On new building spawn: camera gently pans to face the new building, then resumes rotation
- On storm trigger: camera pulls back slightly (zoom out) so the full dramatic sky is visible
- On rainbow: camera tilts up slightly to show the rainbow arc above the city

**Hackathon Minimum Viable Version:**

If Three.js setup takes too long, the fallback is **CSS 3D isometric transforms on the existing SVG buildings** — pure CSS, no library:

```css
.city-scene {
  transform: rotateX(60deg) rotateZ(-45deg);
  transform-style: preserve-3d;
}
.building {
  transform: translateZ(var(--height));
  transition: transform 0.6s ease;
}
```

This gives a convincing isometric look with zero 3D library overhead. Weather is still handled via CSS filter: `brightness()`, `blur()`, and overlay divs with rain SVGs. Achievable in 30 minutes.

---

### 8.3 🎮 Level-Based City Evolution Mechanism

The city doesn't just grow — it *transforms* across 5 distinct evolutionary stages. Each level represents a fundamentally different city identity, not just more buildings of the same type.

**The 5 Evolution Levels:**

| Level | Name | Unlock Threshold | City Identity | Visual Signature |
|---|---|---|---|---|
| 1 | **Seed Village** | 0 actions | Humble beginnings, 2–3 buildings, dirt paths | Warm dawn light, misty hills, wooden market stall |
| 2 | **Growing Town** | 8 healthy actions | Community forming, 5–7 buildings, paved paths | Full daylight, flowers along paths, market is busy |
| 3 | **Thriving City** | 20 healthy actions | Multiple districts, fountains, park with pond | Golden hour light, birds on rooftops, bridge over water |
| 4 | **Flourishing Metropolis** | 40 healthy actions | Mix of density + greenery, transit line visible | Warm sunsets, lanterns lit at dusk, rooftop gardens |
| 5 | **Utopian City** | 70 healthy actions | Solar panels, community amphitheatre, floating gardens | Magical golden light, aurora-tinted sky, bioluminescent plants |

**Level Transition — The Evolution Sequence:**

A level-up is a cinematic moment, not a silent badge:

1. **Pulse:** All current buildings pulse with a golden glow (500ms)
2. **Pull-back:** Camera zooms out 30% to reveal the full scope of the city (800ms)
3. **Title card:** Full-screen overlay fades in — `"Your city evolved. Level [X]: [Name]"` with the level's illustrated badge
4. **New buildings rise:** 2–3 new building types characteristic of the new level animate up from the ground simultaneously
5. **Sky shift:** The sky transitions to the new level's signature light (e.g. Level 5's aurora tint) over 1500ms
6. **Celebration particles:** Amber and green particle burst from the city center
7. **Resume:** Camera returns to normal rotation, city is now visibly different

**New Buildings Unlocked Per Level:**

| Level | New Building Types Added |
|---|---|
| 1 → 2 | Paved road segment, flower bed, community well |
| 2 → 3 | Stone bridge, park pond with lily pads, fountain, second market district |
| 3 → 4 | Transit line (cable car or tram track), rooftop garden on community center, dusk lanterns |
| 4 → 5 | Solar panel array, amphitheatre, floating garden platform, aurora sky layer |

**Persistent Buildings — Nothing Is Lost:**

Every building ever earned stays in the city across all levels. The evolution adds *to* the city, never replaces it. The market stall from Level 1 still stands in Level 5 — now it has neighbours. This is critical for the emotional contract: your effort always compounds.

**Storm Interaction with Levels:**

A storm never destroys buildings or resets level progress. What changes across levels is the storm's *visual drama* — a Level 5 city in a storm looks epic (like a fantasy city besieged), while a Level 1 village in a storm just looks gloomy. The stakes feel proportional to how much the user has built.

**The Level Badge — Shareable Identity:**

Each level unlocks a shareable city badge card:
- City name (user can name their city at Level 2+)
- Level illustration (unique art per level)
- Current weather state snapshot
- Stats: total swaps, pauses, days active
- Generated at: `nudge.app/city/[userID]` as a shareable link

**Data Model Addition:**

```json
"city": {
  "level": 1,
  "levelName": "Seed Village",
  "totalHealthyActions": 0,
  "levelThresholds": [0, 8, 20, 40, 70],
  "levelUpPending": false,
  "cityName": "",
  "buildings": [...],
  "weatherState": "sunny",
  "stormLevel": 0
}
```

`levelUpPending` is set to `true` when `totalHealthyActions` crosses a threshold — the cinematic sequence plays on next app open if they close mid-session.

---

## 9. Demo Script (2-Minute Pitch)

1. **Open app** — show the city (even partially built is fine, pre-load some state)
2. **Craving Decoder** — Type "I want something sweet and chocolatey" live, show AI response
3. **5-Minute Pause** — Tap one mini-game, show the breathing UI
4. **Social Shield** — Type "Going to McDonald's with friends" — show the stealth picks
5. **City Builder** — Show the city in golden-hour state after the craving session. Then show what happens when you tap "simulate 2 missed days" — clouds roll in, rain starts, buildings dim. Then complete a Recovery Quest live — rainbow sequence plays.
6. **Forgiveness Mechanic** — Show that the storm doesn't punish, it *invites you back*. The city needs you. That's the emotional hook.

**Closing line:** *"Every other app makes you feel bad for eating. NUDGE makes eating better feel like saving a city you actually care about."*

---

## 10. Judging Criteria Alignment

| Judging Criterion | NUDGE's Answer |
|---|---|
| Innovation | Behavioral interception, not calorie tracking. First app to use craving science + AI decoders. |
| Impact | Addresses root cause of failure (cravings, social pressure, shame loops). |
| Feasibility | React + Claude API. Fully buildable in 2 hours. No backend required. |
| UX/Design | Living city with real-time weather reacting to behaviour. Storm builds, rainbow follows recovery. Narrative tension no food app has ever had. |
| Completeness | Working Craving Decoder + 5-Min Pause + City Builder = full loop in 2 hours. |

---

## 10. Stretch Features (Post-Hackathon)

- Wearable integration (stress spike → proactive nudge)
- Camera food recognition ("what is this?" → NUDGE rates it + suggests swap)
- Weekly "City Report" email with personalized insights
- Group cities (families, friend groups)
- Habit Stack builder (tie healthy food habits to existing anchors)
- Craving calendar heatmap (visualize patterns)

---

*NUDGE — Built for the moment before the choice, not the morning after.*
