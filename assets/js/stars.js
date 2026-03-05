(() => {
  const c = document.getElementById("starfield");
  if (!c) return;
  const ctx = c.getContext("2d");

  let w, h, stars;

  function resize() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
    const n = Math.min(420, Math.floor((w * h) / 9000));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 1 + 0.2,
      r: Math.random() * 1.2 + 0.2,
      tw: Math.random() * Math.PI * 2
    }));
  }

  function tick(t) {
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "rgba(2,5,8,0.55)";
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      s.tw += 0.03 * s.z;
      s.y += 0.08 * s.z;
      if (s.y > h + 10) { s.y = -10; s.x = Math.random() * w; }

      const a = 0.45 + 0.35 * Math.sin(s.tw);
      ctx.globalAlpha = a;
      ctx.fillStyle = "rgba(200,240,224,1)";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(tick);
})();
