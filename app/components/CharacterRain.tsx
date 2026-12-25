"use client";

import { useEffect, useRef } from "react";

const CHARS = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
const COLORS = ["90, 200, 250", "0, 122, 255"];
const LINE_HEIGHT = 16;

interface Drop {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
  color: string;
  char: string;
}

const pick = (list: string | string[]) => list[Math.floor(Math.random() * list.length)];

export default function CharacterRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let drops: Drop[] = [];

    const createDrop = (): Drop => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 2 - canvas.height,
      speed: Math.random() * 1.5 + 0.5,
      length: Math.floor(Math.random() * 15) + 5,
      opacity: Math.random() * 0.5 + 0.2,
      color: pick(COLORS),
      char: pick(CHARS),
    });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array.from({ length: Math.floor(canvas.width / 24) }, createDrop);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "14px monospace";

      for (const drop of drops) {
        drop.y += drop.speed;
        if (drop.y - drop.length * LINE_HEIGHT > canvas.height) {
          Object.assign(drop, createDrop(), { y: 0 });
        }
        for (let i = 0; i < drop.length; i++) {
          const y = drop.y - i * LINE_HEIGHT;
          if (y < 0 || y > canvas.height) continue;
          ctx.fillStyle = `rgba(${drop.color}, ${drop.opacity * (1 - i / drop.length)})`;
          ctx.fillText(drop.char, drop.x, y);
        }
      }
      frame = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-[5]"
      style={{ opacity: 0.5, filter: "blur(1.2px)" }}
    />
  );
}
