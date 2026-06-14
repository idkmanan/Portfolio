// Client motion system: particle field, custom cursor, parallax, tilt, reveal-on-scroll.
// All visual effects are consolidated into a single requestAnimationFrame loop where possible.

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

/* ---------------- Particle field ---------------- */
function initParticles() {
  const canvas = document.getElementById("particles") as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  type P = { x: number; y: number; z: number; r: number; vx: number; vy: number; tw: number; ph: number };
  let particles: P[] = [];

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = w * dpr;
    canvas!.height = h * dpr;
    canvas!.style.width = w + "px";
    canvas!.style.height = h + "px";
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = Math.min(110, Math.floor((w * h) / 16000));
    particles = Array.from({ length: target }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      tw: Math.random() * Math.PI * 2,
      ph: Math.random() * 0.02 + 0.005,
    }));
  }

  let t = 0;
  function frame() {
    ctx!.clearRect(0, 0, w, h);
    t += 1;
    for (const p of particles) {
      p.x += p.vx * (0.4 + p.z);
      p.y += p.vy * (0.4 + p.z);
      p.tw += p.ph;

      if (p.x < -5) p.x = w + 5;
      if (p.x > w + 5) p.x = -5;
      if (p.y < -5) p.y = h + 5;
      if (p.y > h + 5) p.y = -5;

      const shimmer = (Math.sin(p.tw) + 1) / 2;
      const alpha = (0.06 + p.z * 0.22) * (0.4 + shimmer * 0.6);
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, p.r * (0.6 + p.z), 0, Math.PI * 2);
      ctx!.fillStyle = `rgba(232, 226, 210, ${alpha})`;
      ctx!.fill();
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  if (prefersReduced) {
    // draw one static frame
    frame = () => {};
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 226, 210, ${0.08 + p.z * 0.15})`;
      ctx.fill();
    }
  } else {
    requestAnimationFrame(frame);
  }
}

/* ---------------- Custom cursor ---------------- */
function initCursor() {
  if (isTouch) return;
  document.body.classList.add("custom-cursor");

  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  document.body.append(dot, ring);

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });

  function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  const interactive = "a, button, .tilt, .chip, [data-cursor]";
  document.addEventListener("mouseover", (e) => {
    if ((e.target as Element).closest(interactive)) ring.classList.add("is-active");
  });
  document.addEventListener("mouseout", (e) => {
    if ((e.target as Element).closest(interactive)) ring.classList.remove("is-active");
  });
}

/* ---------------- Hero parallax ---------------- */
function initParallax() {
  if (isTouch || prefersReduced) return;
  const hero = document.querySelector<HTMLElement>("[data-parallax-root]");
  if (!hero) return;
  const layers = Array.from(hero.querySelectorAll<HTMLElement>("[data-depth]"));

  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;

  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;
    ty = (e.clientY - r.top) / r.height - 0.5;
  });
  hero.addEventListener("mouseleave", () => {
    tx = 0;
    ty = 0;
  });

  function loop() {
    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    for (const l of layers) {
      const d = parseFloat(l.dataset.depth || "0");
      l.style.transform = `translate3d(${cx * d * 40}px, ${cy * d * 40}px, 0)`;
    }
    requestAnimationFrame(loop);
  }
  loop();
}

/* ---------------- Tilt cards ---------------- */
function initTilt() {
  if (isTouch || prefersReduced) return;
  const cards = document.querySelectorAll<HTMLElement>(".tilt");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-py * 5}deg) rotateY(${px * 5}deg) translateZ(0)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
    });
  });
}

/* ---------------- Reveal on scroll ---------------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (prefersReduced) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.transitionDelay =
            (entry.target as HTMLElement).dataset.delay || "0s";
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((el) => io.observe(el));
}

function boot() {
  initParticles();
  initCursor();
  initParallax();
  initTilt();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
