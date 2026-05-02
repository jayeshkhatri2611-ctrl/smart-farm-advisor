
# Smart Agriculture Advisory AI Agent

A farmer-friendly web app that gives personalized crop advice from crop, soil, and weather inputs. Includes a chatbot, mock weather card, and English/Hindi toggle.

## Note on the stack

Your spec asks for Python Flask. This Lovable environment runs **TypeScript on Cloudflare Workers** — Flask can't execute here. I'll build the backend as a TanStack server route at `POST /api/recommend` with **identical request/response shape and identical rule logic**, so the behavior matches your Flask spec exactly. Everything lives in one repo (no separate `/frontend` `/backend` folders), which is the correct pattern for this stack.

## Pages

**1. Home (`/`)**
- Hero: app name, tagline, big "Open Dashboard" CTA
- 3 feature cards: Personalized advice, Weather-aware, Multilingual (EN/HI)
- Clean green agricultural theme, mobile-first

**2. Dashboard (`/dashboard`)**
- Mock weather widget at top (location, temp, condition, humidity — static/simulated)
- **Advisory form card**:
  - Crop (text input, e.g. "wheat")
  - Soil Type (text input, e.g. "clay")
  - Weather (dropdown: low_rain / normal / humid)
  - Big "Get Recommendation" button with loading state
  - Inline validation for empty fields
- **Recommendations output**: list of cards, each with an icon (droplet, leaf, bug, etc.), title, and description
- **Chatbot panel** (side or bottom): ask questions like "What fertilizer for wheat?" — answered by the same rule engine with pattern matching on crop/soil/weather keywords
- **EN / हिं language toggle** in header — switches all UI labels and recommendation text

## Backend: `POST /api/recommend`

TanStack server route at `src/routes/api/recommend.ts`.

**Request:**
```json
{ "crop": "wheat", "soil": "clay", "weather": "humid" }
```

**Response:**
```json
{
  "recommendations": [
    { "id": "fert-n",   "category": "fertilizer", "title": "Nitrogen fertilizer", "detail": "Wheat benefits from nitrogen-rich fertilizer during tillering." },
    { "id": "drainage", "category": "soil",       "title": "Ensure drainage",      "detail": "Clay soil retains water — add organic matter and raised beds." },
    { "id": "pest",     "category": "warning",    "title": "Pest risk warning",    "detail": "Humid weather increases fungal and pest pressure. Scout regularly." }
  ]
}
```

**Validation:** Zod schema rejects empty crop/soil and invalid weather enum → returns 400 with `{ error }`.

## Rule engine (matches your spec exactly)

A single pure function `getRecommendations({ crop, soil, weather })` used by both the API route and the chatbot.

| Condition | Recommendation |
|---|---|
| crop = wheat | Nitrogen fertilizer |
| crop = rice | Maintain standing water, potassium fertilizer |
| crop = maize | Phosphorus + balanced NPK |
| soil = clay | Ensure drainage |
| soil = sandy | Frequent light irrigation, organic mulch |
| soil = loamy | Ideal — maintain organic matter |
| weather = low_rain | Increase irrigation frequency |
| weather = humid | Pest & fungal risk warning |
| weather = normal | Standard schedule |

Each rule produces a structured recommendation object. Easy to extend later.

## Chatbot

Lightweight conversational UI (no LLM needed for v1). Parses the user's message for crop/soil/weather keywords and runs the same rule engine, then formats a friendly reply. Examples it handles:
- "What fertilizer for wheat?" → nitrogen rule
- "My soil is clay, what should I do?" → drainage rule
- "Weather is humid" → pest warning

Falls back to: "Try asking about a crop, soil type, or weather condition."

## Hindi support

Each rule carries `{ en, hi }` strings. UI labels use a small i18n dictionary keyed off the toggle state stored in localStorage.

## Design

- Palette: forest green primary, cream background, earthy accents (Sage & Cream / Forest & Moss inspired)
- Big rounded cards, generous spacing, large tap targets
- Lucide icons (Wheat, Droplets, Bug, Sprout, CloudRain)
- Responsive: form stacks on mobile, two-column on desktop

## Technical details

- Frontend: React + TanStack Router routes (`/`, `/dashboard`)
- Backend: `src/routes/api/recommend.ts` server route with Zod validation
- Shared rule engine in `src/lib/recommendations.ts` (used by API + chatbot)
- i18n dictionary in `src/lib/i18n.ts`
- shadcn components: Card, Input, Select, Button, Badge
- Frontend calls API via `fetch("/api/recommend", { method: "POST", body: JSON.stringify(...) })`
- Loading + error states on the form
- No database, no auth — fully stateless, instant responses

## Out of scope for v1

- Real weather API (mocked)
- LLM-powered chatbot (rule-based; can upgrade later)
- User accounts / saved history
