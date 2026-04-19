/* =====================================================
   modal.js — Open/close modals, directions panel,
              reward XP update
====================================================== */

// =================== OPEN MODAL ===================
function openModal(key) {
  const content = MODALS[key];
  if (!content) return;

  document.getElementById('modal-content').innerHTML = content;
  document.getElementById('modal-bg').classList.add('open');

  // Special post-render logic per modal type:
  if (key === 'reward')     setupRewardModal();
  if (key === 'directions') setupDirectionsModal();
  if (key === 'ai')         initAIChat();
}

// =================== CLOSE MODAL ===================
function closeModal() {
  document.getElementById('modal-bg').classList.remove('open');
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modal-bg')) closeModal();
}

// =================== REWARD MODAL — update live XP ===================
function setupRewardModal() {
  const pct  = Math.min(100, Math.round(((xp % XP_MAX) / XP_MAX) * 100));
  const lvl  = Math.floor(xp / XP_MAX) + 1;
  const next = XP_MAX - (xp % XP_MAX);

  const fill = document.getElementById('rwd-fill');
  const txt  = document.getElementById('rwd-xp-txt');
  const sub  = document.getElementById('rwd-sub');
  const you  = document.getElementById('rwd-you');
  const lvlEl= document.getElementById('rwd-lvl');

  if (fill)  fill.style.width  = pct + '%';
  if (txt)   txt.textContent   = `${xp} / ${lvl * XP_MAX} XP`;
  if (sub)   sub.textContent   = `${next} XP to next level`;
  if (you)   you.textContent   = `${xp} XP`;
  if (lvlEl) lvlEl.textContent = `LVL ${lvl}`;
}

// =================== DIRECTIONS MODAL ===================
function setupDirectionsModal() {
  const list = document.getElementById('dir-list');
  if (!list) return;

  list.innerHTML = Object.entries(PLACES).map(([key, p]) => `
    <button onclick="startDirection('${key}')"
      style="font-family:'Press Start 2P',monospace;font-size:6px;
             padding:8px;background:var(--b3);border:2px solid var(--b4);
             color:var(--oceanxl);cursor:pointer;text-align:left;width:100%">
      ${p.emoji} ${p.label}
      <span style="color:var(--accent);float:right">${p.transport}</span>
    </button>`).join('');
}

// =================== START DIRECTION TO PLACE ===================
function startDirection(key) {
  const p = PLACES[key];
  if (!p) return;
  closeModal();

  const fx = playerPos.x * mapW;
  const fy = playerPos.y * mapH;
  const tx = p.x * mapW;
  const ty = p.y * mapH;

  drawDirection(fx, fy, tx, ty);

  // Estimate walk time (rough pixels → minutes)
  const dx   = Math.abs(fx - tx);
  const dy   = Math.abs(fy - ty);
  const dist = Math.round(Math.sqrt(dx * dx + dy * dy) * 0.05);

  // Show navigation toast
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%);
    background: var(--ocean); color: #fff;
    font-family: 'Press Start 2P', monospace; font-size: 7px;
    padding: 10px 18px; z-index: 99999;
    box-shadow: 4px 4px 0 #0a3a80; text-align: center; max-width: 90vw;`;
  toast.innerHTML = `
    🗺️ NAVIGATING TO ${p.label}<br>
    <span style="color:var(--accent);font-size:6px">~${dist} min walk • ${p.transport}</span><br>
    <span style="font-size:5px;color:#90caf9">Yellow line shows your path!</span>`;
  document.body.appendChild(toast);

  // After 2.2s: move pet, remove line and toast
  setTimeout(() => {
    toast.remove();
    movePlayer(p.x, p.y, '📍 ' + p.label);
    clearDirection();
    addXP(20);
  }, 2200);
}
