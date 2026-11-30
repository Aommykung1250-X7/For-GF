"use client";

import { motion } from "framer-motion";
import { CalendarHeart, Sparkles } from "lucide-react";
import React, { useEffect, useState } from "react";
import { STORY_CONFIG } from "@/data/story";
import { LaceDivider } from "./CoquetteDecorations";

interface ElapsedTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateElapsed(startISO: string): ElapsedTime {
  const start = new Date(startISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - start);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export function TimeTogetherSection() {
  const [elapsed, setElapsed] = useState<ElapsedTime | null>(null);

  useEffect(() => {
    const update = () =>
      setElapsed(calculateElapsed(STORY_CONFIG.firstTalkDateISO));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "วัน", eng: "Days", value: elapsed?.days ?? 0 },
    { label: "ชั่วโมง", eng: "Hours", value: elapsed?.hours ?? 0 },
    { label: "นาที", eng: "Minutes", value: elapsed?.minutes ?? 0 },
    { label: "วินาที", eng: "Seconds", value: elapsed?.seconds ?? 0 },
  ];

  return (
    <section
      id="counter"
      className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div data-scroll-anchor aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="coquette-glass relative overflow-hidden rounded-[32px] px-6 py-10 text-center sm:px-12 sm:py-14"
      >
        {/* Decorative top tape */}
        <div className="washi-polka pointer-events-none absolute -top-2 left-1/2 h-5 w-28 -translate-x-1/2 rotate-1 rounded-xs opacity-85" />

        <p className="font-serif text-base italic tracking-wider text-rose-400">
          {STORY_CONFIG.counter.eyebrow}
        </p>

        <h2 className="mt-2 flex items-center justify-center gap-2 text-2xl font-semibold text-[#4a2334] sm:text-4xl">
          <CalendarHeart className="h-6 w-6 text-rose-400 sm:h-7 sm:w-7" />
          <span>{STORY_CONFIG.counter.title}</span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#7b495e] sm:text-base">
          {STORY_CONFIG.counter.subtitle}
        </p>

        {/* Live Counter Boxes */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.eng}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="relative rounded-2xl border border-pink-200/80 bg-white/85 px-4 py-5 shadow-[0_10px_24px_-12px_rgba(219,108,151,0.28)]"
            >
              <span className="font-hand block text-3xl font-bold tabular-nums text-rose-500 sm:text-4xl">
                {elapsed === null
                  ? "--"
                  : unit.eng === "Days"
                  ? unit.value
                  : String(unit.value).padStart(2, "0")}
              </span>
              <span className="mt-1 block text-xs font-medium text-[#5e2f44]">
                {unit.label}
              </span>
              <span className="font-serif block text-[11px] italic text-pink-300">
                {unit.eng}
              </span>
            </motion.div>
          ))}
        </div>

        <LaceDivider />

        {/* Scrapbook Memory Stamps */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STORY_CONFIG.counter.stamps.map((stamp, idx) => (
            <motion.div
              key={stamp.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-pink-300/80 bg-pink-50/55 px-4 py-3 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                {stamp.icon}
              </span>
              <div>
                <p className="text-[11px] text-[#946076]">{stamp.label}</p>
                <p className="font-hand text-sm font-semibold text-[#4a2334]">
                  {stamp.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 inline-flex items-center gap-1.5 text-xs text-pink-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>นับจากวันที่ {STORY_CONFIG.firstTalkDateThai} และจะนับต่อไปเรื่อยๆ นะ</span>
        </div>
      </motion.div>
    </section>
  );
}
