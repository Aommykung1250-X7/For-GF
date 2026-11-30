"use client";

import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import React, { useState } from "react";
import { STORY_CONFIG } from "@/data/story";
import { LaceDivider, SatinBow, SparkleIcon } from "./CoquetteDecorations";

function FlipNoteCard({
  card,
  index,
}: {
  card: (typeof STORY_CONFIG.openWhenCards)[number];
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="perspective-1200 h-[270px] w-full cursor-pointer sm:h-[280px]"
      onClick={() => setFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      aria-label={`${card.frontTitle} - แตะเพื่อพลิกการ์ด`}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Side */}
        <div className="backface-hidden coquette-glass absolute inset-0 flex flex-col items-center justify-between rounded-[26px] p-6 text-center">
          <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-dashed border-pink-300/65" />

          <span className="rounded-full bg-pink-100/90 px-3 py-1 font-serif text-[11px] font-semibold italic tracking-wider text-rose-500">
            {card.tag}
          </span>

          <div className="flex flex-col items-center">
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 2.8,
                delay: index * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-5xl drop-shadow-xs"
            >
              {card.emoji}
            </motion.span>
            <h3 className="font-hand mt-4 text-lg font-semibold leading-snug text-[#4a2334]">
              {card.frontTitle}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-400">
            <RotateCw className="h-3.5 w-3.5" />
            แตะเพื่อเปิดอ่าน
          </span>
        </div>

        {/* Back Side */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[26px] border-2 border-pink-300/70 bg-gradient-to-br from-[#fff9fb] via-[#fff0f6] to-[#ffe6f0] p-6 text-center shadow-[0_20px_42px_-16px_rgba(219,108,151,0.34)]">
          <div className="flex items-center justify-between">
            <SparkleIcon className="h-4 w-4 text-pink-300" />
            <SatinBow className="h-7 w-10" />
            <SparkleIcon className="h-4 w-4 text-pink-300" />
          </div>

          <div className="my-auto px-1">
            <h4 className="font-hand text-base font-bold text-rose-500">
              {card.backTitle}
            </h4>
            <p className="mt-2.5 text-xs leading-relaxed text-[#5c2c41] sm:text-[13px] sm:leading-relaxed">
              {card.message}
            </p>
          </div>

          <p className="font-hand text-xs font-medium text-rose-400">
            — {card.signature}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function OpenWhenSection() {
  return (
    <section
      id="open-when"
      className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="font-serif text-base italic tracking-wider text-rose-400">
          {STORY_CONFIG.openWhenHeading.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[#4a2334] sm:text-4xl">
          {STORY_CONFIG.openWhenHeading.title}
        </h2>
        <p className="mt-3 text-sm text-[#7b495e] sm:text-base">
          {STORY_CONFIG.openWhenHeading.subtitle}
        </p>
        <LaceDivider />
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STORY_CONFIG.openWhenCards.map((card, index) => (
          <FlipNoteCard key={card.id} card={card} index={index} />
        ))}
      </div>
    </section>
  );
}
