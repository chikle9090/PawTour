/* =====================================================
   stars.js — Animated star field background
   Runs on a canvas behind everything
====================================================== */

(function () {
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');

  let stars = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < 90; i++) {
      stars.push({
        x:  Math.random() * canvas.width,
        y:  Math.random() * canvas.height,
        r:  Math.random() * 2 + 1,       // size 1–3px
        a:  Math.random(),                // current alpha
        da: 0.005 + Math.random() * 0.015 // twinkle speed
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      // twinkle
      s.a += s.da;
      if (s.a > 1 || s.a < 0) s.da *= -1;

      ctx.globalAlpha = Math.max(0, Math.min(1, s.a)) * 0.85;
      ctx.fillStyle = '#90caf9';
      ctx.fillRect(Math.round(s.x), Math.round(s.y), s.r, s.r);
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();
