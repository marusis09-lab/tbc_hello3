"use client";

import { motion } from "framer-motion";
import { tournamentStages } from "@/lib/data";

export default function Bracket() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.04),transparent_70%)]" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            대회{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
              방식
            </span>
          </h2>
          <p className="text-white/50">조별리그부터 결승까지 — 사상 최대 규모의 토너먼트</p>
        </motion.div>

        {/* stages */}
        <div className="relative">
          {/* connecting line */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-green-500 via-yellow-500 to-amber-500 hidden md:block" />

          <div className="space-y-6">
            {tournamentStages.map((stage, i) => (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ x: 8 }}
                className="flex items-start gap-6 group"
              >
                {/* node */}
                <div className="relative z-10 flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    className="w-16 h-16 rounded-full bg-slate-800 border-2 border-white/20 group-hover:border-yellow-400/60 flex items-center justify-center text-2xl transition-colors duration-200"
                  >
                    {stage.icon}
                  </motion.div>
                </div>

                {/* content */}
                <div className="flex-1 bg-slate-800/50 border border-white/10 group-hover:border-yellow-400/20 rounded-xl p-5 transition-colors duration-200">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <h3 className="text-white font-black text-xl">{stage.stage}</h3>
                      <p className="text-white/50 text-sm mt-1">{stage.desc}</p>
                    </div>
                    <div className="flex gap-4 text-right">
                      <div>
                        <div className="text-2xl font-black text-yellow-400">{stage.teams}</div>
                        <div className="text-white/40 text-xs">팀</div>
                      </div>
                      <div>
                        <div className="text-2xl font-black text-green-400">{stage.games}</div>
                        <div className="text-white/40 text-xs">경기</div>
                      </div>
                    </div>
                  </div>

                  {/* progress bar */}
                  <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(stage.games / 72) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-green-500 to-yellow-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* final highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30 text-center"
        >
          <div className="text-4xl mb-2">🏟️</div>
          <h3 className="text-white font-black text-xl">결승전</h3>
          <p className="text-white/60 mt-1">2026년 7월 19일</p>
          <p className="text-yellow-400 font-semibold mt-1">MetLife Stadium · 뉴저지, 미국</p>
        </motion.div>
      </div>
    </section>
  );
}
