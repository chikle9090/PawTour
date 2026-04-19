/* =====================================================
   map.js — Pixel art map canvas, pins, player sprite,
            directions line, click-to-move, pet wander
====================================================== */

let mapW = 0, mapH = 0;
let mapCanvas = null, mapCtx = null;
let mapInited = false;
let playerPos = { x: 0.50, y: 0.50 };

// =================== INIT MAP (called when s-map screen opens) ===================
function initMap() {
  if (mapInited) return;
  mapInited = true;

  mapCanvas = document.getElementById('map-canvas');
  const box  = document.getElementById('pxmap').getBoundingClientRect();
  mapW = Math.round(box.width);
  mapH = Math.round(box.height);

  mapCanvas.width  = mapW;
  mapCanvas.height = mapH;
  mapCanvas.style.width  = mapW + 'px';
  mapCanvas.style.height = mapH + 'px';

  drawPixelMap();
  buildPins();
  buildPlayer();
  setupDirLayer();

  // Click anywhere on map to move pet
  mapCanvas.addEventListener('click', function (e) {
    const rect = mapCanvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / mapW;
    const ny = (e.clientY - rect.top)  / mapH;
    movePlayer(nx, ny);
    addXP(5);
    document.getElementById('coord-lbl').textContent =
      `📍 ${(22.57 + nx * 0.1).toFixed(4)}N, ${(88.36 + ny * 0.05).toFixed(4)}E`;
  });

  // Pet wanders on its own every few seconds
  setInterval(function () {
    if (!document.getElementById('s-map').classList.contains('active')) return;
    const nx = Math.max(0.02, Math.min(0.97, playerPos.x + (Math.random() - 0.5) * 0.04));
    const ny = Math.max(0.02, Math.min(0.97, playerPos.y + (Math.random() - 0.5) * 0.04));
    movePlayer(nx, ny);
  }, 3200);

  // Resize handler
  window.addEventListener('resize', function () {
    if (!document.getElementById('s-map').classList.contains('active')) return;
    const b = document.getElementById('pxmap').getBoundingClientRect();
    mapW = Math.round(b.width);
    mapH = Math.round(b.height);
    mapCanvas.width  = mapW;
    mapCanvas.height = mapH;
    drawPixelMap();
    repositionPins();
    repositionPlayer();
  });
}

// =================== DRAW PIXEL ART MAP ===================
function drawPixelMap() {
  const ctx = mapCtx = mapCanvas.getContext('2d');

  // --- Base land ---
  ctx.fillStyle = '#0d2a18';
  ctx.fillRect(0, 0, mapW, mapH);

  // --- Tile variation grid ---
  const tile = 24;
  for (let x = 0; x < mapW; x += tile) {
    for (let y = 0; y < mapH; y += tile) {
      const r = Math.random();
      if      (r < 0.12) ctx.fillStyle = '#102a1e';
      else if (r < 0.22) ctx.fillStyle = '#0a2016';
      else               ctx.fillStyle = '#0d2a18';
      ctx.fillRect(x, y, tile, tile);
    }
  }

  // --- Water body (top-right — represents Hooghly/bay area) ---
  ctx.fillStyle = '#0a1e3c';
  ctx.fillRect(mapW * 0.72, 0, mapW * 0.28, mapH * 0.35);
  ctx.fillStyle = '#0d2a4c';
  ctx.fillRect(mapW * 0.68, 0, mapW * 0.08, mapH * 0.20);
  // water shimmer
  ctx.fillStyle = 'rgba(21,101,192,0.15)';
  for (let i = 0; i < 8; i++) ctx.fillRect(mapW * 0.73 + i * 12, 12 + i * 8, 20, 3);

  // --- Park / green area (Maidan-style) ---
  ctx.fillStyle = '#0f3020';
  ctx.fillRect(mapW * 0.30, mapH * 0.40, mapW * 0.25, mapH * 0.22);
  ctx.fillStyle = '#1a4a28';
  for (let i = 0; i < 6; i++) ctx.fillRect(mapW * 0.32 + i * 18, mapH * 0.42 + i * 5, 12, 12);

  // --- Horizontal roads ---
  [
    [0.25, 0.58],
    [0.50, 0.64],
    [0.15, 0.48]
  ].forEach(([yo, len]) => {
    ctx.fillStyle = '#2a1f14'; ctx.fillRect(0, mapH * yo, mapW * len, 14);
    ctx.fillStyle = '#3d2e1e'; ctx.fillRect(0, mapH * yo + 2, mapW * len, 10);
    ctx.fillStyle = '#5d4a2a';
    for (let x = 0; x < mapW * len; x += 28) ctx.fillRect(x, mapH * yo + 6, 14, 2);
  });

  // --- Vertical roads ---
  [
    [0.28, 0.70],
    [0.55, 0.80],
    [0.72, 0.55]
  ].forEach(([xo, len]) => {
    ctx.fillStyle = '#2a1f14'; ctx.fillRect(mapW * xo, 0, 14, mapH * len);
    ctx.fillStyle = '#3d2e1e'; ctx.fillRect(mapW * xo + 2, 0, 10, mapH * len);
    ctx.fillStyle = '#5d4a2a';
    for (let y = 0; y < mapH * len; y += 28) ctx.fillRect(mapW * xo + 6, y, 2, 14);
  });

  // --- Pixel buildings ---
  const buildings = [
    { x: 0.10, y: 0.10, w: 0.08, h: 0.12, c: '#0e2a4a' },
    { x: 0.18, y: 0.08, w: 0.06, h: 0.15, c: '#0a2038' },
    { x: 0.42, y: 0.10, w: 0.07, h: 0.10, c: '#0c2244' },
    { x: 0.60, y: 0.15, w: 0.09, h: 0.13, c: '#0e2a4a' },
    { x: 0.80, y: 0.10, w: 0.07, h: 0.12, c: '#0a1e3c' },
    { x: 0.85, y: 0.45, w: 0.08, h: 0.10, c: '#091830' },
    { x: 0.08, y: 0.55, w: 0.10, h: 0.14, c: '#0d2040' },
    { x: 0.60, y: 0.60, w: 0.08, h: 0.12, c: '#0c1e38' },
  ];
  buildings.forEach(b => {
    ctx.fillStyle = b.c;
    ctx.fillRect(mapW * b.x, mapH * b.y, mapW * b.w, mapH * b.h);
    ctx.fillStyle = 'rgba(21,101,192,0.12)';
    ctx.fillRect(mapW * b.x + 2, mapH * b.y + 2, mapW * b.w - 4, mapH * b.h - 4);
    // glowing windows
    ctx.fillStyle = 'rgba(253,216,53,0.4)';
    for (let wi = 0; wi < 3; wi++) {
      for (let hi = 0; hi < 4; hi++) {
        if (Math.random() > 0.4)
          ctx.fillRect(mapW * b.x + 4 + wi * 10, mapH * b.y + 4 + hi * 8, 4, 4);
      }
    }
  });

  // --- Compass rose ---
  ctx.fillStyle = 'rgba(21,101,192,0.3)';
  ctx.fillRect(mapW - 44, mapH - 44, 36, 36);
  ctx.font = '10px monospace';
  ctx.fillStyle = '#fdd835'; ctx.fillText('N', mapW - 33, mapH - 28);
  ctx.fillStyle = '#42a5f5'; ctx.fillText('S', mapW - 33, mapH - 12);

  // --- Map label ---
  ctx.fillStyle = 'rgba(13,32,64,0.7)';
  ctx.fillRect(6, mapH - 26, 200, 20);
  ctx.fillStyle = '#42a5f5';
  ctx.font = '7px monospace';
  ctx.fillText('KOLKATA, WEST BENGAL, INDIA', 10, mapH - 13);
}

// =================== BUILD PLACE PINS ===================
function buildPins() {
  const pxmap = document.getElementById('pxmap');
  Object.entries(PLACES).forEach(([key, p]) => {
    const el = document.createElement('div');
    el.className = 'map-pin-el';
    el.id = 'pin-' + key;
    el.innerHTML = `
      <span class="pin-icon-el">${p.emoji}</span>
      <div class="pin-lbl">${p.label}</div>
      <div class="pin-price">${p.price}</div>`;
    el.onclick = () => visitPlace(key);
    pxmap.appendChild(el);
  });
  repositionPins();
}

function repositionPins() {
  Object.entries(PLACES).forEach(([key, p]) => {
    const el = document.getElementById('pin-' + key);
    if (el) {
      el.style.left = (p.x * mapW - 30) + 'px';
      el.style.top  = (p.y * mapH - 36) + 'px';
    }
  });
}

// =================== BUILD PLAYER SPRITE ===================
function buildPlayer() {
  const pxmap = document.getElementById('pxmap');
  const el = document.createElement('div');
  el.className = 'player-el';
  el.id = 'player-el';
  const icon = pet === 'cat' ? '🐈' : '🐕';
  const name = pet === 'cat' ? 'WHISKERS' : 'BUDDY';
  el.innerHTML = `
    <span class="player-icon">${icon}</span>
    <div class="player-lbl" id="player-lbl">${name} + YOU</div>`;
  pxmap.appendChild(el);
  repositionPlayer();
}

function repositionPlayer() {
  const el = document.getElementById('player-el');
  if (el) {
    el.style.left = (playerPos.x * mapW - 20) + 'px';
    el.style.top  = (playerPos.y * mapH - 36) + 'px';
  }
}

function movePlayer(nx, ny, label) {
  playerPos = { x: nx, y: ny };
  repositionPlayer();
  if (label) document.getElementById('coord-lbl').textContent = '📍 ' + label;
}

// =================== DIRECTION LINE (SVG layer) ===================
function setupDirLayer() {
  const svg = document.getElementById('dir-layer');
  svg.setAttribute('width',  mapW);
  svg.setAttribute('height', mapH);

  // inject CSS animation for dashes once
  if (!document.getElementById('dash-style')) {
    const s = document.createElement('style');
    s.id = 'dash-style';
    s.textContent = '@keyframes dash { to { stroke-dashoffset: -28; } }';
    document.head.appendChild(s);
  }
}

function drawDirection(fromX, fromY, toX, toY) {
  const svg = document.getElementById('dir-layer');
  svg.innerHTML = '';

  const midX = (fromX + toX) / 2;

  // Dashed animated step path
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  path.setAttribute('points',           `${fromX},${fromY} ${midX},${fromY} ${midX},${toY} ${toX},${toY}`);
  path.setAttribute('stroke',           '#fdd835');
  path.setAttribute('stroke-width',     '3');
  path.setAttribute('fill',             'none');
  path.setAttribute('stroke-dasharray', '8,6');
  path.setAttribute('stroke-linecap',   'square');
  path.style.animation = 'dash 0.7s linear infinite';
  svg.appendChild(path);

  // Arrowhead at destination
  const arr = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  arr.setAttribute('points', `${toX},${toY - 8} ${toX - 6},${toY + 4} ${toX + 6},${toY + 4}`);
  arr.setAttribute('fill', '#fdd835');
  svg.appendChild(arr);
}

function clearDirection() {
  const svg = document.getElementById('dir-layer');
  if (svg) svg.innerHTML = '';
}

// =================== VISIT PLACE (moves pet + opens modal) ===================
function visitPlace(key) {
  const p = PLACES[key];
  if (!p) return;

  // Draw direction line from current player pos to destination
  const fx = playerPos.x * mapW;
  const fy = playerPos.y * mapH;
  const tx = p.x * mapW;
  const ty = p.y * mapH;
  drawDirection(fx, fy, tx, ty);

  // After 1.4s, move pet there and clear line
  setTimeout(() => {
    movePlayer(p.x, p.y, '📍 ' + p.label);
    addXP(20);
    clearDirection();
  }, 1400);

  // Open modal
  const modalKey =
    (key === 'police' || key === 'hospital') ? 'emergency' :
    key === 'howrah'   ? 'transport' :
    key === 'kalighat' ? 'heritage'  : key;
  openModal(modalKey);
}
