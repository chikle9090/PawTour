# GAMEFIELD — Pixel Travel Adventure
### West Bengal Edition · MVP v1.0

---

## 📁 Project Structure

```
gamefield/
│
├── index.html          ← Main HTML (all screens live here)
│
├── css/
│   └── main.css        ← All styles, colors, layout, animations
│
├── js/
│   ├── data.js         ← 🔧 EDIT THIS to add places, prices, AI answers
│   ├── stars.js        ← Animated star background canvas
│   ├── nav.js          ← Screen navigation, pet select, XP system, trees
│   ├── map.js          ← Pixel art map canvas, pins, player, directions
│   ├── search.js       ← Search bar, autocomplete, GPS locate
│   ├── modal.js        ← Open/close modals, directions panel
│   └── ai.js           ← AI guide chat (keyword-based responses)
│
└── README.md           ← This file
```

---

## 🚀 How to Run Locally

### Option 1 — Just double-click (simplest)
1. Download all files keeping the folder structure
2. Double-click `index.html`
3. It opens in your browser — done!

> ⚠️ Some browsers block local JS file loading.
> If something looks broken, use Option 2.

---

### Option 2 — VS Code Live Server (recommended)
1. Open the `gamefield/` folder in VS Code
2. Install the **Live Server** extension
   - Click Extensions (left sidebar) → search "Live Server" → Install
3. Right-click `index.html` → **"Open with Live Server"**
4. Browser opens at `http://127.0.0.1:5500` — fully working!

---

### Option 3 — Python local server
Open terminal in the gamefield folder and run:
```
# Python 3
python -m http.server 8080

# Then open browser at:
http://localhost:8080
```

---

### Option 4 — Deploy online FREE (share with anyone)
1. Go to https://app.netlify.com/drop
2. Drag the entire `gamefield/` folder onto the page
3. Get a live link instantly!

---

## 🔧 How to Modify

### Change colors (theme)
Edit `css/main.css` → look for `:root { ... }` at the top.
All colors are CSS variables — change one line, updates everywhere.

### Add a new place on the map
Edit `js/data.js` → find `const PLACES = { ... }`
Add a new entry like this:
```js
dakshineswar: {
  x: 0.50, y: 0.10,       // position on map (0.0 to 1.0)
  emoji: '🛕',
  label: 'DAKSHINESWAR',
  price: 'Free entry',
  transport: '🚌 Bus ₹5'
},
```
Then add a button in `index.html` sidebar and a modal in `data.js → MODALS`.

### Add new search results
Edit `js/data.js` → find `const SEARCH_DATA = [ ... ]`
Add:
```js
{ n: 'Dakshineswar Temple', key: 'dakshineswar', loc: 'North Kolkata' },
```

### Add AI chat responses
Edit `js/data.js` → find `const AI_ANSWERS = { ... }`
Add a new key:
```js
temple: 'Dakshineswar Kali Temple is free to visit! Open 6am–12:30pm and 3pm–8:30pm. Metro + walk is cheapest — ₹10 metro + ₹20 auto.',
```
Then in `js/ai.js` → add keyword matching:
```js
if (msg.includes('dakshineswar') || msg.includes('temple'))
  return AI_ANSWERS.temple;
```

### Change scam prices
Edit `js/data.js` → find `MODALS.scam` → update the price ranges inside.

### Add new screens / pages
Add a new `<div class="screen" id="s-yourscreen">` in `index.html`
then call `goTo('s-yourscreen')` from any button.

---

## 🎮 Features

| Feature | Where |
|---|---|
| Landing page with pixel pets | `index.html` + `css/main.css` |
| Login / Sign Up | `index.html` (s-auth screen) |
| Pet selection (Dog / Cat) | `index.html` + `js/nav.js` |
| Pixel art hand-drawn map | `js/map.js` → `drawPixelMap()` |
| Place pins on map | `js/data.js` → `PLACES` |
| Click map to move pet | `js/map.js` |
| Pet wanders automatically | `js/map.js` (setInterval) |
| Search bar with autocomplete | `js/search.js` |
| GPS locate me | `js/search.js` → `locMe()` |
| Directions with animated line | `js/map.js` + `js/modal.js` |
| Place info modals | `js/data.js` → `MODALS` |
| Scam price protection | `js/data.js` → `MODALS.scam` |
| Emergency contacts | `js/data.js` → `MODALS.emergency` |
| Voice descriptions | `js/nav.js` → `speak()` |
| AI guide chat | `js/ai.js` |
| XP + level system | `js/nav.js` → `addXP()` |
| Leaderboard | `js/data.js` → `MODALS.reward` |
| Animated stars background | `js/stars.js` |

---

## 📞 Tech Stack

- Pure HTML + CSS + Vanilla JavaScript
- No frameworks, no npm, no build step
- Google Fonts: Press Start 2P (pixel font)
- Canvas API for map drawing and stars
- SVG for direction line overlay
- Web Speech API for voice descriptions
- Geolocation API for GPS

---

## 🗺️ Future Plans (v2.0)

- [ ] Real Google Maps / Mapbox integration
- [ ] Claude AI API for smarter chat guide
- [ ] More West Bengal cities (Darjeeling, Siliguri, Digha)
- [ ] Real user accounts (Firebase / Supabase)
- [ ] Real money reward points system
- [ ] More pets (rabbit, parrot...)
- [ ] Multiplayer / friend leaderboards
- [ ] PWA (installable as mobile app)
