"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import { wcFacts } from "@/lib/data";

interface Ball {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

function useDaysSinceStart() {
  const [days, setDays] = useState(0);
  useEffect(() => {
    const start = wcFacts.startDate.getTime();
    const now = Date.now();
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    setDays(diff);
  }, []);
  return days;
}

function FloatingBalls() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ballsRef = useRef<Ball[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;
    ballsRef.current = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: 18 + Math.random() * 22,
      opacity: 0.08 + Math.random() * 0.12,
    }));
  }, []);

  useAnimationFrame(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ballsRef.current.forEach((b) => {
      b.x += b.vx;
      b.y += b.vy;
      if (b.x < -b.size) b.x = W + b.size;
      if (b.x > W + b.size) b.x = -b.size;
      if (b.y < -b.size) b.y = H + b.size;
      if (b.y > H + b.size) b.y = -b.size;

      ctx.globalAlpha = b.opacity;
      ctx.font = `${b.size * 2}px serif`;
      ctx.fillText("⚽", b.x, b.y);
    });
    ctx.globalAlpha = 1;
  });

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export default function Hero() {
  const daysSince = useDaysSinceStart();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-green-950 to-slate-900">
      <FloatingBalls />

      {/* grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* live badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/40 text-green-400 px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          {daysSince > 0
            ? `대회 진행 중 · D+${daysSince}`
            : "대회가 곧 시작됩니다"}
        </motion.div>

        {/* title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-6xl md:text-8xl font-black text-white leading-none mb-4 tracking-tight"
        >
          FIFA
          <br />
          <span className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
            월드컵
          </span>
          <br />
          <span className="text-4xl md:text-6xl font-bold text-white/80">
            2026
          </span>
        </motion.h1>

        {/* slogan */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-xl md:text-2xl text-white/60 font-medium mt-6 mb-4"
        >
          우리가 함께하는 축구의 미래
        </motion.p>

        {/* host info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          {[
            { flag: "🇺🇸", name: "미국" },
            { flag: "🇨🇦", name: "캐나다" },
            { flag: "🇲🇽", name: "멕시코" },
          ].map((h) => (
            <motion.div
              key={h.name}
              whileHover={{ scale: 1.08, y: -4 }}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-3 rounded-xl text-white font-semibold"
            >
              <span className="text-2xl">{h.flag}</span>
              <span>{h.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* date range */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-8 text-white/40 text-sm"
        >
          2026.6.11 ~ 7.19 · 3개국 공동 개최 (사상 최초)
        </motion.p>

        {/* scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="inline-block text-white/30 text-3xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
