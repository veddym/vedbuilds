"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  base: number;
  speed: number;
  phase: number;
  tint: string;
};

type Shooter = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 0 → 1
  len: number;
};

const TINTS = ["255,255,255", "255,255,255", "255,255,255", "214,200,255", "196,181,253"];

/** Motion is on unless the device asks for reduced motion — `?motion=on` forces it on. */
function motionAllowed() {
  if (document.documentElement.dataset.motion === "on") return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (new URLSearchParams(window.location.search).get("motion") === "on") {
      document.documentElement.dataset.motion = "on";
    }

    let stars: Star[] = [];
    let shooter: Shooter | null = null;
    let nextShooterAt = performance.now() + 2500;
    let raf = 0;
    let width = 0;
    let height = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(650, Math.floor((width * height) / 2100));
      stars = Array.from({ length: count }, () => {
        const big = Math.random() < 0.08;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: big ? 1.2 + Math.random() * 0.8 : 0.45 + Math.random() * 0.8,
          base: 0.5 + Math.random() * 0.5,
          speed: 0.4 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          tint: TINTS[Math.floor(Math.random() * TINTS.length)],
        };
      });
    };

    const drawStars = (t: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = animate ? 0.55 + 0.45 * Math.sin(t * 0.001 * s.speed + s.phase) : 0.8;
        const a = s.base * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint},${a})`;
        ctx.fill();
        if (s.r > 1.1) {
          // soft halo on the brightest stars
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196,181,253,${a * 0.08})`;
          ctx.fill();
        }
      }
    };

    const spawnShooter = () => {
      const angle = (18 + Math.random() * 20) * (Math.PI / 180);
      const speed = 0.9 + Math.random() * 0.5; // px per ms
      const fromLeft = Math.random() < 0.5;
      shooter = {
        x: fromLeft ? Math.random() * width * 0.5 : width * 0.5 + Math.random() * width * 0.5,
        y: Math.random() * height * 0.35,
        vx: (fromLeft ? 1 : -1) * Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        len: 140 + Math.random() * 90,
      };
    };

    const drawShooter = (dt: number) => {
      if (!shooter) return;
      shooter.life += dt / 1100;
      shooter.x += shooter.vx * dt;
      shooter.y += shooter.vy * dt;
      const fade = Math.sin(Math.min(shooter.life, 1) * Math.PI); // in, then out
      const mag = Math.hypot(shooter.vx, shooter.vy);
      const tx = shooter.x - (shooter.vx / mag) * shooter.len;
      const ty = shooter.y - (shooter.vy / mag) * shooter.len;
      const grad = ctx.createLinearGradient(shooter.x, shooter.y, tx, ty);
      grad.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
      grad.addColorStop(0.25, `rgba(214,200,255,${0.45 * fade})`);
      grad.addColorStop(1, "rgba(196,181,253,0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(shooter.x, shooter.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      if (shooter.life >= 1) shooter = null;
    };

    let last = performance.now();
    const frame = (t: number) => {
      const dt = Math.min(t - last, 50);
      last = t;
      if (!motionAllowed()) {
        drawStars(t, false);
        raf = 0;
        return; // stand still; restarted if motion gets turned on
      }
      drawStars(t, true);
      if (!shooter && t >= nextShooterAt) {
        spawnShooter();
        nextShooterAt = t + 5000 + Math.random() * 7000;
      }
      drawShooter(dt);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf) cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    build();
    start();

    const onResize = () => {
      build();
      if (!raf) drawStars(performance.now(), false);
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        start();
      }
    };
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new MutationObserver(start); // reacts to the motion toggle
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
