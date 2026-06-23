"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactConfetti from "react-confetti";
import { useWindowSize } from "@/lib/useWindowSize";

// ─── Fireworks Canvas ───────────────────────────────────────────────────────

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  radius: number;
}

interface Firework {
  x: number;
  y: number;
  particles: Particle[];
}

const FW_COLORS = [
  "#facc15", "#f97316", "#ef4444", "#22c55e",
  "#3b82f6", "#a855f7", "#ffffff", "#fb923c",
];

function spawnFirework(x: number, y: number): Firework {
  const count = 80 + Math.floor(Math.random() * 40);
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const speed = 2.5 + Math.random() * 4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
      radius: 2 + Math.random() * 2.5,
    });
  }
  return { x, y, particles };
}

function FireworksCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fireworksRef = useRef<Firework[]>([]);
  const rafRef = useRef<number>(0);
  const spawnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startSpawning = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;

    let count = 0;
    const maxBursts = 14;

    const spawn = () => {
      if (count >= maxBursts) return;
      const x = W * 0.15 + Math.random() * W * 0.7;
      const y = H * 0.1 + Math.random() * H * 0.5;
      fireworksRef.current.push(spawnFirework(x, y));
      count++;
      spawnTimerRef.current = setTimeout(spawn, 220 + Math.random() * 180);
    };
    spawn();
  }, []);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    fireworksRef.current = [];
    startSpawning();

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      fireworksRef.current = fireworksRef.current.filter((fw) => {
        fw.particles = fw.particles.filter((p) => p.alpha > 0.02);
        fw.particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.07; // gravity
          p.vx *= 0.98;
          p.alpha -= 0.016;

          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });
        return fw.particles.length > 0;
      });

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (spawnTimerRef.current) clearTimeout(spawnTimerRef.current);
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      fireworksRef.current = [];
    };
  }, [active, startSpawning]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

// ─── Crowd Silhouettes ───────────────────────────────────────────────────────

// jersey colors per person — cycles through vivid team colors
const JERSEY_COLORS = [
  "#ef4444", // red
  "#3b82f6", // blue
  "#22c55e", // green
  "#facc15", // yellow
  "#f97316", // orange
  "#a855f7", // purple
  "#ffffff", // white
  "#06b6d4", // cyan
  "#ec4899", // pink
  "#84cc16", // lime
];

const SKIN_TONES = ["#FDDBB4", "#F1A97E", "#C68642", "#8D5524"];

interface FanProps {
  celebrating: boolean;
  delay: number;
  size: number;
  jersey: string;
  skin: string;
  num: number;
}

function Fan({ celebrating, delay, size, jersey, skin, num }: FanProps) {
  const armAnim = celebrating
    ? { rotate: [20, -60, 20] }
    : { rotate: 20 };
  const bodyAnim = celebrating
    ? { y: [0, -size * 0.22, 0, -size * 0.14, 0] }
    : { y: 0 };
  const armTrans = {
    duration: 0.45,
    repeat: celebrating ? Infinity : 0,
    delay,
    ease: "easeInOut" as const,
  };

  const s = size;
  return (
    <motion.svg
      viewBox="0 0 40 72"
      width={s}
      height={s * 1.8}
      style={{ flexShrink: 0, overflow: "visible" }}
      animate={bodyAnim}
      transition={{ duration: 0.45, repeat: celebrating ? Infinity : 0, delay }}
    >
      {/* head */}
      <circle cx="20" cy="10" r="8" fill={skin} />
      {/* hair */}
      <ellipse cx="20" cy="4" rx="8" ry="4" fill="#4a3728" />
      {/* eyes */}
      <circle cx="17" cy="10" r="1.2" fill="#1a1a1a" />
      <circle cx="23" cy="10" r="1.2" fill="#1a1a1a" />
      {/* smile when celebrating */}
      {celebrating && (
        <path d="M16 14 Q20 18 24 14" stroke="#1a1a1a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      )}
      {/* body / jersey */}
      <rect x="12" y="19" width="16" height="24" rx="4" fill={jersey} />
      {/* jersey number */}
      <text x="20" y="34" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold" opacity="0.8">
        {num}
      </text>
      {/* left arm */}
      <motion.g
        style={{ transformOrigin: "13px 21px" }}
        animate={{ ...armAnim }}
        transition={armTrans}
      >
        <rect x="5" y="19" width="7" height="18" rx="3.5" fill={jersey} />
        <ellipse cx="8.5" cy="37" rx="3.5" ry="3" fill={skin} />
      </motion.g>
      {/* right arm — mirror */}
      <motion.g
        style={{ transformOrigin: "27px 21px" }}
        animate={{ rotate: celebrating ? [-20, 60, -20] : -20 }}
        transition={armTrans}
      >
        <rect x="28" y="19" width="7" height="18" rx="3.5" fill={jersey} />
        <ellipse cx="31.5" cy="37" rx="3.5" ry="3" fill={skin} />
      </motion.g>
      {/* pants */}
      <rect x="12" y="42" width="14" height="16" rx="3" fill="#1e3a5f" />
      {/* left leg */}
      <rect x="12" y="56" width="6" height="14" rx="3" fill="#374151" />
      {/* right leg */}
      <rect x="22" y="56" width="6" height="14" rx="3" fill="#374151" />
    </motion.svg>
  );
}

// Rows: [personSize, count] — rendered bottom-up via flex column-reverse
const CROWD_ROWS: [number, number][] = [
  [42, 13], // front row — largest
  [34, 17],
  [28, 22],
  [22, 26], // back row — smallest
];

// Deterministic fan configs — no Math.random() in render
const FAN_CONFIGS: { jersey: string; skin: string; num: number }[][] =
  CROWD_ROWS.map(([, count], ri) =>
    Array.from({ length: count }, (_, ci) => ({
      jersey: JERSEY_COLORS[(ci * 3 + ri * 2) % JERSEY_COLORS.length],
      skin: SKIN_TONES[(ci + ri) % SKIN_TONES.length],
      num: (ci % 9) + 1,
    }))
  );

function StadiumCrowd({ celebrating }: { celebrating: boolean }) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 pointer-events-none select-none"
      style={{ zIndex: 3 }}
    >
      {/* bleacher gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-800/90 via-slate-800/40 to-transparent" />

      {/* rows stacked from bottom using flex column-reverse */}
      <div className="relative flex flex-col-reverse">
        {CROWD_ROWS.map(([personSize, count], ri) => (
          <div
            key={ri}
            className="flex justify-around items-end w-full"
            style={{ height: `${personSize * 1.8}px` }}
          >
            {Array.from({ length: count }).map((_, ci) => (
              <Fan
                key={ci}
                celebrating={celebrating}
                delay={(ci * 0.06 + ri * 0.05) % 0.55}
                size={personSize}
                jersey={FAN_CONFIGS[ri][ci].jersey}
                skin={FAN_CONFIGS[ri][ci].skin}
                num={FAN_CONFIGS[ri][ci].num}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Crowd Roar Audio ────────────────────────────────────────────────────────

function playCrowdRoar() {
  try {
    const ctx = new AudioContext();

    // white noise burst → bandpass → shaped like crowd roar
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 800;
    bandpass.Q.value = 0.4;

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 0.25);
    gainNode.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.6);
    gainNode.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 2.0);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 3.0);

    source.connect(bandpass);
    bandpass.connect(gainNode);
    gainNode.connect(ctx.destination);
    source.start();
  } catch {
    // audio not available — silently skip
  }
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function GoalCelebration() {
  const [celebrating, setCelebrating] = useState(false);
  const [goalCount, setGoalCount] = useState(0);
  const { width, height } = useWindowSize();

  const handleGoal = useCallback(() => {
    setGoalCount((c) => c + 1);
    setCelebrating(true);
    playCrowdRoar();
    setTimeout(() => setCelebrating(false), 5000);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden bg-slate-950 min-h-[640px]">
      {/* fireworks canvas (inside section) */}
      <FireworksCanvas active={celebrating} />

      {/* full-screen confetti */}
      {celebrating && (
        <ReactConfetti
          width={width}
          height={height}
          numberOfPieces={420}
          recycle={false}
          gravity={0.28}
          colors={["#22c55e", "#eab308", "#ef4444", "#ffffff", "#3b82f6", "#a855f7"]}
          style={{ position: "fixed", top: 0, left: 0, zIndex: 9999, pointerEvents: "none" }}
        />
      )}

      {/* stadium crowd silhouettes */}
      <StadiumCrowd celebrating={celebrating} />

      {/* floodlight glow when celebrating */}
      <AnimatePresence>
        {celebrating && (
          <motion.div
            key="glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(250,204,21,0.15) 0%, transparent 70%)",
            }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center" style={{ paddingBottom: "230px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            골 세레모니{" "}
            <span className="bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent">
              체험
            </span>
          </h2>
          <p className="text-white/50">버튼을 눌러 경기장의 함성을 느껴보세요!</p>
        </motion.div>

        {/* GOAL button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          onClick={handleGoal}
          disabled={celebrating}
          className="relative overflow-hidden rounded-full px-14 py-6 font-black text-3xl text-white shadow-2xl shadow-green-500/40 disabled:cursor-not-allowed"
          style={{
            background: celebrating
              ? "linear-gradient(135deg,#ca8a04,#f97316)"
              : "linear-gradient(135deg,#16a34a,#059669)",
          }}
        >
          <motion.span
            animate={celebrating ? { scale: [1, 1.15, 1], rotate: [0, -8, 8, 0] } : {}}
            transition={{ duration: 0.4, repeat: celebrating ? Infinity : 0, repeatDelay: 0.3 }}
            className="relative z-10 block"
          >
            ⚽ {celebrating ? "골!!! 🔥" : "슛!"}
          </motion.span>
          {/* ripple */}
          <motion.span
            key={goalCount}
            className="absolute inset-0 rounded-full bg-white/25"
            initial={{ scale: 0, opacity: 0.7 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.7 }}
          />
        </motion.button>

        {/* GOOOAL text */}
        <AnimatePresence>
          {celebrating && (
            <motion.div
              key={goalCount}
              initial={{ opacity: 0, scale: 0.3, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: -30 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="mt-10"
            >
              <motion.p
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-5xl md:text-7xl font-black bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 bg-clip-text text-transparent leading-none"
              >
                GOOOOAL!
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-3 text-2xl"
              >
                🎉🏆🎊
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {goalCount > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 inline-flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2 rounded-full"
          >
            <span className="text-green-400 font-black text-lg">{goalCount}</span>
            <span className="text-white/40 text-sm">골 기록</span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
