/* =====================================================
   data.js — All game data lives here.
   Edit this file to add new places, prices, etc.
====================================================== */

// =================== PLACE PINS ON MAP ===================
// x and y are 0.0 to 1.0 (fraction of map width/height)
const PLACES = {
  cafe: {
    x: 0.15, y: 0.30,
    emoji: '☕',
    label: 'MISHTI CAFE',
    price: '₹50–150',
    transport: '🚶 Park St'
  },
  heritage: {
    x: 0.45, y: 0.18,
    emoji: '🏛️',
    label: 'VICTORIA MEM',
    price: 'Entry ₹20',
    transport: '🚌 Bus ₹5'
  },
  market: {
    x: 0.65, y: 0.28,
    emoji: '🛍️',
    label: 'NEW MARKET',
    price: '₹30–500',
    transport: '🚇 Metro ₹10'
  },
  hotel: {
    x: 0.22, y: 0.55,
    emoji: '🏨',
    label: 'PARK HOTEL',
    price: '₹4000+/night',
    transport: '🚇 Park St'
  },
  howrah: {
    x: 0.78, y: 0.42,
    emoji: '🚉',
    label: 'HOWRAH STN',
    price: 'All routes',
    transport: '🚌 Train'
  },
  police: {
    x: 0.55, y: 0.60,
    emoji: '🚔',
    label: 'POLICE STN',
    price: 'Emergency',
    transport: '📞 100'
  },
  hospital: {
    x: 0.35, y: 0.68,
    emoji: '🏥',
    label: 'SSKMCH',
    price: 'Govt Hospital',
    transport: '📞 108'
  },
  kalighat: {
    x: 0.20, y: 0.72,
    emoji: '🛕',
    label: 'KALIGHAT',
    price: 'Free entry',
    transport: '🚇 Metro ₹10'
  }
};

// =================== SEARCH SUGGESTIONS ===================
// Add more places here to make search smarter
const SEARCH_DATA = [
  { n: 'Victoria Memorial',  key: 'heritage', loc: 'Kolkata' },
  { n: 'New Market',         key: 'market',   loc: 'Kolkata' },
  { n: 'Howrah Station',     key: 'howrah',   loc: 'Kolkata' },
  { n: 'Park Hotel',         key: 'hotel',    loc: 'Park Street' },
  { n: 'Kalighat Temple',    key: 'kalighat', loc: 'Kolkata' },
  { n: 'Mishti Cafe',        key: 'cafe',     loc: 'Park Street' },
  { n: 'Police Station',     key: 'police',   loc: 'Kolkata' },
  { n: 'SSKMCH Hospital',    key: 'hospital', loc: 'Kolkata' },
  { n: 'Darjeeling',         key: 'heritage', loc: 'WB Hills' },
  { n: 'Sundarbans',         key: 'heritage', loc: 'WB Delta' },
  { n: 'Digha Beach',        key: 'heritage', loc: 'WB Coast' },
  { n: 'Science City',       key: 'heritage', loc: 'Kolkata' },
  { n: 'Dakshineswar',       key: 'heritage', loc: 'Kolkata' },
  { n: 'Howrah Bridge',      key: 'howrah',   loc: 'Kolkata' },
];

// =================== AI RESPONSES ===================
// Add more keywords and replies to improve AI guide
const AI_ANSWERS = {
  puchka:
    'Puchka in Kolkata — ₹10 for 6 pcs at Vivekananda Park and Triangular Park. Best in the city! Your pet earns +15 XP for street food exploration!',

  transport:
    'Cheapest transport in Kolkata: City Bus ₹5, Metro ₹5–₹25 (AC!), Tram ₹7 (unique!), Shared Auto ₹10–₹30. Always prefer bus or metro to save money!',

  metro:
    'Kolkata Metro runs from Dakshineswar to Kavi Subhas (N-S line) and Airport to Howrah Maidan (E-W line). Fare: ₹5–₹25. Fastest way across the city!',

  food:
    'Bengali food you MUST try: Mishti Doi (₹20–50), Kathi Roll (₹40–80), Biryani (₹80–150), Rasgolla (₹40–100), Puchka (₹10–20 for 6 pcs).',

  victoria:
    'Victoria Memorial — entry ₹20 for Indians. Open Tue–Sun 10am–5pm. Built 1906–1921. 25 galleries. Must visit! Your pet gets +50 XP here.',

  darjeeling:
    'Darjeeling — toy train is UNESCO heritage! Best in Mar–May and Oct–Nov. Nearest airport: Bagdogra (IXB). Budget: ₹1500–3000/day. Amazing tea gardens!',

  sundarbans:
    'Sundarbans — largest mangrove forest, home to Bengal tigers. Best Oct–Feb. Nearest city: Canning. Boat safari ₹500–1500. Very rewarding for XP!',

  scam:
    'Common scams: taxi overcharging (always use app cabs), fake guides at monuments, overpriced souvenirs. Use the SCAM button for real price ranges!',

  hotel:
    'Budget hotels in Kolkata: ₹500–1500/night in Sudder Street area. Mid-range: ₹1500–4000. Park Hotel (luxury) ₹4000+. Always check reviews!',

  howrah:
    'Howrah Bridge — free to walk! Iconic 8-lane cantilever bridge over Hooghly River. Best photo spot at sunrise and evening. No entry fees.',

  default:
    'Great question! As your West Bengal guide, I recommend exploring Kolkata first — Victoria Memorial, New Market, and Park Street. Use the map pins to visit and earn XP!',
};

// =================== MODAL HTML ===================
// Edit these strings to change modal popup content
const MODALS = {

  cafe: `
    <span class="modal-emoji">☕</span>
    <div class="modal-title">MISHTI CAFE</div>
    <div class="modal-body">
      A cozy Bengali sweet shop on Park Street, Kolkata. Famous for Mishti Doi, Rasgulla, and filter coffee!
      <div class="msec">
        <div class="msec-title">🛡️ SCAM PROTECTION</div>
        <div class="price-box">
          Mishti Doi: ₹20–₹60<br>
          Filter Coffee: ₹30–₹80<br>
          Rasgulla (plate): ₹40–₹100
        </div>
        <div class="warn">⚠️ Charged more? That's a SCAM! Show this screen.</div>
      </div>
      <div class="msec">
        <div class="msec-title">🚌 CHEAPEST TRANSPORT</div>
        Bus No.230 from Esplanade → ₹5<br>
        Metro (Park St.) → ₹10<br>
        Auto → ₹30–50
      </div>
      <button class="voice-btn" onclick="speak('Mishti Cafe is a cozy Bengali sweet shop on Park Street Kolkata, famous for Mishti Doi, Rasgulla, and filter coffee.')">🔊 HEAR DESCRIPTION</button>
    </div>`,

  heritage: `
    <span class="modal-emoji">🏛️</span>
    <div class="modal-title">VICTORIA MEMORIAL</div>
    <div class="modal-body">
      Grand marble building built 1906–1921, dedicated to Queen Victoria. Now a museum with 25 galleries showcasing royal history and colonial Bengal.
      <div class="msec">
        <div class="msec-title">🎫 ENTRY FEES</div>
        <div class="price-box">
          Indians: ₹20<br>
          Foreigners: ₹200<br>
          Children under 12: FREE
        </div>
      </div>
      <div class="msec">
        <div class="msec-title">🚌 CHEAPEST TRANSPORT</div>
        Bus (Maidan Stop) → ₹5<br>
        Metro (Maidan Stn.) → ₹10<br>
        Cycle Rickshaw → ₹20
      </div>
      <div class="msec">
        <div class="msec-title">⭐ PET BONUS</div>
        +50 XP for heritage visits!
      </div>
      <button class="voice-btn" onclick="speak('Victoria Memorial is a grand marble building in Kolkata built between 1906 and 1921. It now has 25 galleries of colonial Bengal history.')">🔊 HEAR</button>
    </div>`,

  market: `
    <span class="modal-emoji">🛍️</span>
    <div class="modal-title">NEW MARKET</div>
    <div class="modal-body">
      Kolkata's oldest shopping complex since 1874. Over 2000 shops — clothes, food, electronics, and Bengali handicrafts!
      <div class="msec">
        <div class="msec-title">🛡️ SCAM RANGES</div>
        <div class="price-box">
          Cotton Kurti: ₹150–₹400<br>
          Leather Bag: ₹300–₹800<br>
          Kantha Stitch: ₹200–₹600<br>
          Snacks: ₹20–₹80
        </div>
        <div class="warn">⚠️ Always bargain! Start at 40% of asking price.</div>
      </div>
      <div class="msec">
        <div class="msec-title">🚌 CHEAPEST TRANSPORT</div>
        Bus (Esplanade) → ₹5<br>
        Metro (Chandni Chowk) → ₹10
      </div>
      <button class="voice-btn" onclick="speak('New Market is Kolkatas oldest shopping complex since 1874, with over 2000 shops selling clothes, food, electronics and Bengali handicrafts.')">🔊 HEAR</button>
    </div>`,

  hotel: `
    <span class="modal-emoji">🏨</span>
    <div class="modal-title">PARK HOTEL</div>
    <div class="modal-body">
      Premium heritage hotel on Park Street since 1967. Famous for its bar Someplace Else and authentic Bengali cuisine.
      <div class="msec">
        <div class="msec-title">💰 PRICE RANGES</div>
        <div class="price-box">
          Standard: ₹4000–₹6000/night<br>
          Deluxe: ₹6000–₹9000/night<br>
          Meal: ₹500–₹2000
        </div>
      </div>
      <div class="msec">
        <div class="msec-title">🚌 CHEAPEST TRANSPORT</div>
        Metro (Park St.) → ₹10<br>
        Bus 230 → ₹5
      </div>
      <button class="voice-btn" onclick="speak('Park Hotel is a premium heritage hotel on Park Street Kolkata since 1967, famous for its bar Someplace Else and Bengali cuisine.')">🔊 HEAR</button>
    </div>`,

  transport: `
    <span class="modal-emoji">🚌</span>
    <div class="modal-title">TRANSPORT GUIDE</div>
    <div class="modal-body">
      Kolkata — cheapest ways to get around!
      <div class="msec">
        <div class="msec-title">💰 CHEAPEST OPTIONS</div>
        <div class="price-box">
          🚌 City Bus: ₹5–₹15 anywhere<br>
          🚇 Metro (AC!): ₹5–₹25<br>
          🚋 Tram: ₹7 (unique to Kolkata!)<br>
          🛺 Shared Auto: ₹10–₹30<br>
          🚲 Cycle Rick: ₹20–₹50
        </div>
      </div>
      <div class="msec">
        <div class="msec-title">🛡️ SCAM PROTECTION</div>
        <div class="warn">⚠️ Use Ola/Uber for cabs. Avoid unmetered random taxis!</div>
      </div>
      <div class="msec">
        <div class="msec-title">⭐ PET BONUS</div>
        +10 XP per new transport mode!
      </div>
    </div>`,

  emergency: `
    <span class="modal-emoji">🚨</span>
    <div class="modal-title">EMERGENCY CONTACTS</div>
    <div class="modal-body">
      WEST BENGAL — tap number to call!
      <div class="emg-grid">
        <div class="emg-card police" onclick="window.location='tel:100'">
          <span class="emg-icon">🚔</span>
          <div class="emg-name">POLICE</div>
          <div class="emg-num">100</div>
        </div>
        <div class="emg-card hosp" onclick="window.location='tel:108'">
          <span class="emg-icon">🏥</span>
          <div class="emg-name">AMBULANCE</div>
          <div class="emg-num">108</div>
        </div>
        <div class="emg-card fire" onclick="window.location='tel:101'">
          <span class="emg-icon">🔥</span>
          <div class="emg-name">FIRE</div>
          <div class="emg-num">101</div>
        </div>
        <div class="emg-card women" onclick="window.location='tel:1091'">
          <span class="emg-icon">👩</span>
          <div class="emg-name">WOMEN HELP</div>
          <div class="emg-num">1091</div>
        </div>
      </div>
      <div class="msec">
        <div class="msec-title">🏥 NEAREST HOSPITALS</div>
        SSKMCH: 033-2223-0000<br>
        Apollo Gleneagles: 033-2320-3040<br>
        Medical College: 033-2241-1573
      </div>
    </div>`,

  scam: `
    <span class="modal-emoji">🛡️</span>
    <div class="modal-title">SCAM PROTECTION</div>
    <div class="modal-body">
      Know fair prices before you pay!
      <div class="msec">
        <div class="msec-title">🍜 FOOD RANGES</div>
        <div class="price-box">
          Puchka: ₹10–₹20 for 6 pcs<br>
          Kathi Roll: ₹40–₹80<br>
          Biryani: ₹80–₹150<br>
          Mishti Doi: ₹20–₹50<br>
          Chai: ₹5–₹15
        </div>
      </div>
      <div class="msec">
        <div class="msec-title">🛍️ MARKET RANGES</div>
        <div class="price-box">
          Cotton Saree: ₹200–₹600<br>
          Shawl/Stole: ₹150–₹400<br>
          Handicrafts: ₹100–₹500<br>
          Souvenirs: ₹50–₹200
        </div>
      </div>
      <div class="msec">
        <div class="msec-title">🚕 TRANSPORT RANGES</div>
        <div class="price-box">
          Auto (local): ₹15–₹50<br>
          Ola/Uber: ₹80–₹200<br>
          E-Rickshaw: ₹20–₹60
        </div>
        <div class="warn">⚠️ Quoted more? Show this screen — you're being SCAMMED!</div>
      </div>
    </div>`,

  reward: `
    <span class="modal-emoji">🏆</span>
    <div class="modal-title">REWARDS</div>
    <div class="modal-body">
      <div style="display:flex;justify-content:space-between;font-size:6px;margin:6px 0 3px">
        <span id="rwd-lvl">LVL 3</span>
        <span id="rwd-xp-txt">120 / 200 XP</span>
      </div>
      <div class="xp-bar-modal"><div class="xp-fill-modal" id="rwd-fill" style="width:60%"></div></div>
      <div style="font-size:5px;color:var(--oceanxl);margin-top:3px" id="rwd-sub">80 XP to next level</div>
      <div class="msec">
        <div class="msec-title">🎖️ BADGES</div>
        <div class="badge-row">🥾 First Steps — Explored the map</div>
        <div class="badge-row">☕ Chai Lover — Visited a cafe</div>
        <div class="badge-row">🚌 Budget Traveller — Used bus</div>
        <div class="badge-row" style="color:#546e7a">🔒 Heritage Hunter — Visit 3 monuments</div>
        <div class="badge-row" style="color:#546e7a">🔒 Bengal Explorer — Visit all zones</div>
      </div>
      <div class="msec">
        <div class="msec-title">📊 LEADERBOARD — WB</div>
        <div class="lb-row"><div class="lb-rank">🥇</div><div class="lb-name">RIYA_WB</div><div class="lb-pts">580 XP</div></div>
        <div class="lb-row"><div class="lb-rank">🥈</div><div class="lb-name">ARJUN_K</div><div class="lb-pts">430 XP</div></div>
        <div class="lb-row"><div class="lb-rank">🥉</div><div class="lb-name">PRIYA_S</div><div class="lb-pts">390 XP</div></div>
        <div class="lb-row" style="background:var(--b4)">
          <div class="lb-rank" style="color:var(--oceanlll)">4</div>
          <div class="lb-name" style="color:var(--accent)">YOU</div>
          <div class="lb-pts" id="rwd-you">120 XP</div>
        </div>
      </div>
    </div>`,

  directions: `
    <span class="modal-emoji">🗺️</span>
    <div class="modal-title">DIRECTIONS</div>
    <div class="modal-body">
      <div style="font-size:6px;color:var(--oceanxl);margin-bottom:10px">
        Choose a destination — your pet will walk there with a guided path on the map!
      </div>
      <div style="display:flex;flex-direction:column;gap:7px" id="dir-list"></div>
    </div>`,

  ai: `
    <span class="modal-emoji">🤖</span>
    <div class="modal-title">AI GUIDE — GAMEFIELD</div>
    <div class="modal-body">
      <div class="ai-chat-area" id="ai-chat"></div>
      <div class="ai-input-row">
        <input class="ai-inp" id="ai-inp"
          placeholder="ask about WB travel..."
          onkeydown="if(event.key==='Enter') sendAI()"/>
        <button class="ai-send" onclick="sendAI()">▶ SEND</button>
      </div>
      <div style="font-size:5px;color:var(--oceanxl);margin-top:8px">
        TIP: Ask about places, transport, food, scam prices!
      </div>
    </div>`,
};
