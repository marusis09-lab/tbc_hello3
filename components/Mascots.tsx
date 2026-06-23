"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { mascots } from "@/lib/data";

function MascotCard({ mascot, index }: { mascot: (typeof mascots)[0]; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="relative cursor-pointer"
      style={{ perspective: 1000 }}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, type: "spring", stiffness: 80 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-80"
        whileHover={!flipped ? { scale: 1.04, y: -6 } : {}}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${mascot.color} rounded-2xl flex flex-col items-center justify-center p-8 border border-white/10`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: index * 0.4 }}
            className="text-8xl mb-4"
          >
            {mascot.emoji}
          </motion.div>
          <h3 className="text-3xl font-black text-white">{mascot.name}</h3>
          <p className="text-white/60 text-sm mt-1">{mascot.animal} · {mascot.country}</p>
          <div className="mt-6 text-white/30 text-xs flex items-center gap-1">
            <span>클릭해서 뒤집기</span>
            <span>↺</span>
          </div>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${mascot.color} rounded-2xl flex flex-col items-center justify-center p-8 border border-white/10`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="text-4xl mb-3">{mascot.emoji}</div>
          <h3 className="text-xl font-black text-white mb-4">{mascot.name}</h3>
          <p className="text-white/80 text-sm text-center leading-relaxed">
            {mascot.description}
          </p>
          <div className="mt-6 text-white/30 text-xs flex items-center gap-1">
            <span>다시 클릭</span>
            <span>↺</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Mascots() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.06),transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            공식{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              마스코트
            </span>
          </h2>
          <p className="text-white/50">카드를 클릭해서 각 마스코트의 이야기를 확인하세요</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mascots.map((m, i) => (
            <MascotCard key={m.name} mascot={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
