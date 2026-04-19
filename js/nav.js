/* =====================================================
   nav.js — Screen navigation, pet selection, XP, trees
====================================================== */

// =================== GLOBAL STATE ===================
let pet = 'dog';   // 'dog' or 'cat'
let xp  = 120;
const XP_MAX = 200;

// =================== PIXEL TREES (landing screen) ===================
(function buildTrees() {
  const row = document.getElementById('trees-row');
  if (!row) return;
  for (let i = 0; i < 12; i++) {
    const d = document.createElement('div');
    d.innerHTML = `
      <svg width="34" height="50" viewBox="0 0 10 14">
        <rect x="4" y="10" width="2" height="4" fill="#0a2a50"/>
        <rect x="2" y="6"  width="6" height="5" fill="#0d3460"/>
        <rect x="3" y="3"  width="4" height="4" fill="#1565c0"/>
        <rect x="4" y="1"  width="2" height="3" fill="#1976d2"/>
        <rect x="5" y="0"  width="1" height="2" fill="#42a5f5"/>
      </svg>`;
    row.appendChild(d);
  }
})();

// =================== SCREEN NAVIGATION ===================
function goTo(screenId, sub) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  if (screenId === 's-auth' && sub) switchTab(sub);
  if (screenId === 's-map') setTimeout(initMap, 80); // slight delay for layout
}

// =================== AUTH TABS ===================
function switchTab(tabName) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('on'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('on'));
  document.getElementById('tab-' + tabName).classList.add('on');
  document.getElementById('af-'  + tabName).classList.add('on');
}

// =================== PET SELECTION ===================
function pickPet(p) {
  pet = p;

  // Highlight chosen card
  document.querySelectorAll('.pet-card').forEach(c => c.classList.remove('chosen'));
  document.getElementById('pc-' + p).classList.add('chosen');

  // Enable confirm button
  const btn = document.getElementById('btn-confirm-pet');
  btn.disabled = false;
  btn.style.opacity = '1';

  // Update map topbar icon
  const icon = p === 'dog' ? '🐕' : '🐈';
  document.getElementById('top-pet').textContent = icon;

  // Update player sprite if map is already built
  const playerIcon = document.querySelector('.player-icon');
  if (playerIcon) playerIcon.textContent = icon;

  const playerLbl = document.getElementById('player-lbl');
  if (playerLbl) playerLbl.textContent = (p === 'dog' ? 'BUDDY' : 'WHISKERS') + ' + YOU';
}

// =================== XP SYSTEM ===================
function addXP(amount) {
  xp += amount;

  // Update top bar
  const pct = Math.min(100, ((xp % XP_MAX) / XP_MAX) * 100);
  const lvl = Math.floor(xp / XP_MAX) + 1;
  document.getElementById('xp-fill-bar').style.width = pct + '%';
  document.getElementById('xp-txt').textContent =
    `XP ${xp} / ${lvl * XP_MAX} \u00a0|\u00a0 LVL ${lvl} \u00a0|\u00a0 KOLKATA ZONE`;
}

// =================== VOICE / TEXT TO SPEECH ===================
function speak(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  } else {
    alert('Voice not supported in this browser.');
  }
}
