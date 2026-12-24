// The hacky sack on the home page. Click or tap it to keep it in the air.
{
  const zone = document.querySelector(".kick-zone");
  const sack = document.querySelector(".sack");
  const score = document.querySelector(".kick-score");
  const SIZE = 72, GRAVITY = 1300;
  let x = 0, y = 0, vx = 0, vy = 0, spin = 0, kicks = 0, best = 0, last = 0, flying = false; // y is the height above the floor

  const maxX = () => (zone.clientWidth - SIZE) / 2;
  const draw = () => { sack.style.transform = `translate(${x}px, ${-y}px) rotate(${spin}deg)`; };

  function step(now) {
    const dt = Math.min((now - last) / 1000, 0.03);
    last = now;
    vy -= GRAVITY * dt;
    x += vx * dt;
    y += vy * dt;
    spin += vx * dt * 1.5;
    if (Math.abs(x) > maxX()) { x = Math.sign(x) * maxX(); vx = -vx * 0.8; }
    if (y > zone.clientHeight - SIZE) { y = zone.clientHeight - SIZE; vy = Math.min(vy, 0); }
    if (y <= 0) {
      y = 0;
      flying = false;
      score.textContent = `Dropped! Kicks: ${kicks} · Best: ${best}`;
      kicks = 0;
    }
    draw();
    if (flying) requestAnimationFrame(step);
  }

  function kick(side) {
    kicks += 1;
    best = Math.max(best, kicks);
    score.textContent = `Kicks: ${kicks} · Best: ${best}`;
    vy = 660;
    vx = -side * 170 + (Math.random() - 0.5) * 90;
    if (!flying) { flying = true; last = performance.now(); requestAnimationFrame(step); }
  }

  sack.addEventListener("pointerdown", (e) => {
    const box = sack.getBoundingClientRect();
    kick((e.clientX - box.left - box.width / 2) / (box.width / 2));
  });
  sack.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); kick(0); }
  });
  addEventListener("resize", () => { x = Math.max(-maxX(), Math.min(maxX(), x)); draw(); });
}
