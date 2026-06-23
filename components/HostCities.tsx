"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { hostCities, City } from "@/lib/data";

const countryColors: Record<string, string> = {
  "🇺🇸": "from-blue-600 to-blue-900",
  "🇨🇦": "from-red-600 to-red-900",
  "🇲🇽": "from-green-600 to-green-900",
};

function CityCard({ city, index }: { city: City; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-xl overflow-hidden cursor-pointer group"
      whileHover={{ scale: 1.04, zIndex: 10 }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${countryColors[city.country]} opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
      <div className="relative p-4 border border-white/10 rounded-xl bg-slate-900/60 backdrop-blur-sm min-h-[120px] flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-2xl">{city.country}</span>
            <p className="text-white font-bold mt-1 text-sm leading-tight">{city.name}</p>
            <p className="text-white/40 text-xs">{city.countryName}</p>
          </div>
          <div className="text-right">
            <span className="text-green-400 font-black text-xl">{city.matches}</span>
            <p className="text-white/40 text-xs">경기</p>
          </div>
        </div>

        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 overflow-hidden"
            >
              <p className="text-white/60 text-xs leading-relaxed">{city.stadium}</p>
              <p className="text-white/40 text-xs mt-0.5">
                수용 {city.capacity.toLocaleString()}명
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function HostCities() {
  const [filter, setFilter] = useState<string>("전체");

  const filters = ["전체", "🇺🇸 미국", "🇨🇦 캐나다", "🇲🇽 멕시코"];
  const flagMap: Record<string, string> = {
    "전체": "",
    "🇺🇸 미국": "🇺🇸",
    "🇨🇦 캐나다": "🇨🇦",
    "🇲🇽 멕시코": "🇲🇽",
  };

  const filtered =
    filter === "전체"
      ? hostCities
      : hostCities.filter((c) => c.country === flagMap[filter]);

  return (
    <section className="py-24 bg-slate-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.06),transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              16개
            </span>{" "}
            개최 도시
          </h2>
          <p className="text-white/50">카드를 호버하면 경기장 정보를 볼 수 있습니다</p>
        </motion.div>

        {/* filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                filter === f
                  ? "bg-green-500 border-green-500 text-white"
                  : "bg-white/5 border-white/20 text-white/60 hover:text-white hover:border-white/40"
              }`}
            >
              {f}
            </motion.button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filtered.map((city, i) => (
              <motion.div
                key={city.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                <CityCard city={city} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
