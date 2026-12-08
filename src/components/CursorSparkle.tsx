"use client";

import { useEffect, useRef } from "react";

type Sparkle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 1 → 0
  size: number;
  spin: number;
  color: string;
};

const COLORS = ["255,255,255", "214,200,255", "196,181,253", "167,139,250"];
const MAX = 40;

/** Motion is on unless the device asks for reduced motion — `?motion=on` forces it on. */
function motionAllowed() {
  if (document.documentElement.dataset.motion === "on") return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Draws a tiny four-point star. */
function drawStar(ctx: CanvasRenderingContext2D, s: Sparkle) {
  const r = s.size * (0.4 + 0.6 * s.life);
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.rotate(s.spin);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.fillStyle = `rgba(${s.color},${0.9 * s.life})`;
  ctx.shadowColor = `rgba(196,181,253,${0.8 * s.life})`;
  ctx.shadowBlur = 6;
  ctx.fill();
  ctx.restore();
}

/** A few tiny fading sparkles that follow the mouse (laptops/desktops only). */
export default function CursorSparkle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Only for a real mouse — phones and tablets don't get it
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sparkles: Sparkle[] = [];
    let raf = 0;
    let lastFrame = 0;
    let lastSpawn = 0;
    let lastX = -999;
    let lastY = -999;

    const frame = (t: number) => {
      const dt = Math.min(t - lastFrame, 50);
      lastFrame = t;
      ctx.clearRect(0, 0, width, height);
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life -= dt / 750;
        if (s.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 0.00005 * dt; // drift gently downward
        s.spin += 0.002 * dt;
        drawStar(ctx, s);
      }
      // the loop only runs while there are sparkles on screen
      raf = sparkles.length ? requestAnimationFrame(frame) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !motionAllowed()) return;
      const now = performance.now();
      const moved = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (now - lastSpawn < 40 || moved < 14 || sparkles.length >= MAX) return;
      lastSpawn = now;
      lastX = e.clientX;
      lastY = e.clientY;
      sparkles.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        life: 1,
        size: 2.5 + Math.random() * 3,
        spin: Math.random() * Math.PI,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      if (!raf) {
        lastFrame = now;
        raf = requestAnimationFrame(frame);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />;
}
