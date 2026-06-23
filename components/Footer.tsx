"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 py-12">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="text-4xl font-black text-white mb-2">
            FIFA{" "}
            <span className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
              2026
            </span>
          </div>
          <p className="text-white/40 text-sm mb-6">
            🇺🇸 미국 &nbsp;·&nbsp; 🇨🇦 캐나다 &nbsp;·&nbsp; 🇲🇽 멕시코
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-white/30 text-xs mb-8">
            <span>2026.6.11 ~ 7.19</span>
            <span>48개국 참가</span>
            <span>104경기</span>
            <span>16개 개최 도시</span>
          </div>

          <div className="border-t border-white/10 pt-6">
            <p className="text-white/20 text-xs">
              이 사이트는 공식 FIFA 사이트가 아닌 팬이 제작한 브랜딩 사이트입니다.
              모든 상표 및 로고의 권리는 FIFA에 귀속됩니다.
            </p>
            <p className="text-white/10 text-xs mt-2">
              Built with Next.js · Framer Motion · Deployed on Vercel
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
