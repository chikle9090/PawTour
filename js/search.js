/* =====================================================
   search.js — Search bar, autocomplete, GPS locate
====================================================== */

// =================== AUTOCOMPLETE ===================
function onSrch() {
  const q    = document.getElementById('srch-inp').value.toLowerCase();
  const drop = document.getElementById('srch-drop');

  if (q.length < 2) { drop.style.display = 'none'; return; }

  const results = SEARCH_DATA.filter(s => s.n.toLowerCase().includes(q));
  if (!results.length) { drop.style.display = 'none'; return; }

  drop.innerHTML = results.map(s => {
    const emoji = PLACES[s.key] ? PLACES[s.key].emoji : '📍';
    return `<div class="search-item" onclick="selectSrch('${s.key}','${s.n}')">
      ${emoji} ${s.n}
      <span style="color:var(--oceanlll);font-size:5px"> — ${s.loc}</span>
    </div>`;
  }).join('');

  drop.style.display = 'block';
}

// =================== SEARCH GO ===================
function doSrch() {
  const q = document.getElementById('srch-inp').value.toLowerCase();
  const found = SEARCH_DATA.find(s => s.n.toLowerCase().includes(q));
  if (found) {
    selectSrch(found.key, found.n);
  } else {
    // Unknown place — open AI guide for suggestions
    openModal('ai');
  }
  document.getElementById('srch-drop').style.display = 'none';
}

// =================== SELECT SUGGESTION ===================
function selectSrch(key, name) {
  document.getElementById('srch-inp').value = name;
  document.getElementById('srch-drop').style.display = 'none';
  visitPlace(key);
}

// =================== CLOSE DROPDOWN ON OUTSIDE CLICK ===================
document.addEventListener('click', function (e) {
  if (!e.target.closest('.search-bar')) {
    const drop = document.getElementById('srch-drop');
    if (drop) drop.style.display = 'none';
  }
});

// =================== MY LOCATION (GPS) ===================
function locMe() {
  if (!navigator.geolocation) { alert('Geolocation not available'); return; }

  navigator.geolocation.getCurrentPosition(
    function (pos) {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      document.getElementById('coord-lbl').textContent =
        `📍 ${lat.toFixed(4)}N, ${lng.toFixed(4)}E`;
      movePlayer(0.5, 0.5, '📍 YOUR LOCATION');
      addXP(10);
    },
    function () {
      // Permission denied or unavailable — default to Kolkata centre
      document.getElementById('coord-lbl').textContent = '📍 KOLKATA (DEFAULT)';
    }
  );
}
