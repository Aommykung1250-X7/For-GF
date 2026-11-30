"use client";

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import React, { useCallback, useRef, useState } from "react";
import { STORY_CONFIG } from "@/data/story";
import { smoothScrollToId } from "@/lib/smoothScroll";
import { SatinBow, SparkleIcon } from "./CoquetteDecorations";

export function MiniGameSection({
  unlocked,
  onUnlock,
}: {
  unlocked: boolean;
  onUnlock: () => void;
}) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noOffset, setNoOffset] = useState<{ x: number; y: number } | null>(
    null
  );

  const dodgeNoButton = useCallback(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const rect = arena.getBoundingClientRect();
    const maxX = Math.max(40, rect.width / 2 - 86);
    const maxY = Math.max(24, rect.height / 2 - 32);

    // Pick a playful new spot away from current offset
    let nextX = (Math.random() * 2 - 1) * maxX;
    let nextY = (Math.random() * 2 - 1) * maxY;

    if (noOffset && Math.hypot(nextX - noOffset.x, nextY - noOffset.y) < 70) {
      nextX = noOffset.x > 0 ? -maxX * 0.8 : maxX * 0.8;
      nextY = noOffset.y > 0 ? -maxY * 0.75 : maxY * 0.75;
    }

    setNoOffset({ x: nextX, y: nextY });
    setDodgeCount((prev) => prev + 1);
  }, [noOffset]);

  const handleYesClick = () => {
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#f472b6", "#fb7185", "#fbcfe8", "#fda4af", "#ffffff"],
    });
    onUnlock();
  };

  const noLabel =
    STORY_CONFIG.miniGame.noLabels[
      Math.min(dodgeCount, STORY_CONFIG.miniGame.noLabels.length - 1)
    ];

  const yesScale = Math.min(1 + dodgeCount * 0.06, 1.28);

  return (
    <section
      id="minigame"
      className="relative z-10 mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75 }}
        className="coquette-glass relative overflow-hidden rounded-[32px] px-6 py-12 text-center sm:px-12 sm:py-14"
      >
        <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-dashed border-pink-300/60" />

        <div className="mx-auto mb-3 flex justify-center">
          <SatinBow className="h-12 w-18" />
        </div>

        <p className="font-serif text-base italic tracking-wider text-rose-400">
          {STORY_CONFIG.miniGame.eyebrow}
        </p>

        <h2 className="mt-1 text-2xl font-semibold text-[#4a2334] sm:text-3xl">
          {STORY_CONFIG.miniGame.title}
        </h2>

        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.div
              key="quiz-active"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="mt-6"
            >
              <p className="font-hand mx-auto max-w-xl text-lg leading-relaxed text-[#5c2c41] sm:text-xl">
                {STORY_CONFIG.miniGame.question}
              </p>

              {/* Playful Dodging Arena */}
              <div
                ref={arenaRef}
                className="relative mt-8 flex min-h-[190px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border border-pink-200/70 bg-white/60 px-4 py-8 sm:min-h-[210px] sm:flex-row sm:gap-6"
              >
                <SparkleIcon className="pointer-events-none absolute top-3 left-4 h-4 w-4 text-pink-300" />
                <SparkleIcon className="pointer-events-none absolute right-4 bottom-3 h-4 w-4 text-pink-300" />

                {/* YES Button */}
                <motion.button
                  type="button"
                  onClick={handleYesClick}
                  animate={{ scale: yesScale }}
                  whileHover={{ scale: yesScale * 1.05 }}
                  whileTap={{ scale: yesScale * 0.96 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="z-20 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ec6d9e] via-[#f284b0] to-[#e45f93] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(228,95,147,0.6)] sm:text-base"
                >
                  <Heart className="h-4 w-4 fill-white" />
                  <span>{STORY_CONFIG.miniGame.yesLabel}</span>
                </motion.button>

                {/* Dodging NO Button */}
                <motion.button
                  type="button"
                  onMouseEnter={dodgeNoButton}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    dodgeNoButton();
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    dodgeNoButton();
                  }}
                  animate={
                    noOffset
                      ? { x: noOffset.x, y: noOffset.y }
                      : { x: 0, y: 0 }
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  className={`${
                    noOffset ? "absolute" : "relative"
                  } z-10 rounded-full border border-pink-200 bg-white/95 px-5 py-2.5 text-xs font-medium text-[#8a5b6f] shadow-xs transition-colors hover:border-pink-300 sm:text-sm`}
                >
                  {noLabel}
                </motion.button>
              </div>

              {dodgeCount > 0 && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-hand mt-4 text-xs text-rose-400 sm:text-sm"
                >
                  แอบพยายามกดปุ่มหนีไปแล้ว {dodgeCount} ครั้งนะพี่ตูน! ยอมกดรักเถอะ~ 🎀
                </motion.p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="quiz-unlocked"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="mt-6 rounded-3xl border border-pink-200/80 bg-gradient-to-b from-pink-50/90 to-white/90 px-6 py-8"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="text-4xl"
              >
                🥰💗
              </motion.div>
              <h3 className="font-hand mt-3 text-xl font-bold text-rose-500 sm:text-2xl">
                {STORY_CONFIG.miniGame.successTitle}
              </h3>
              <p className="mt-2 text-sm text-[#6b3c50] sm:text-base">
                {STORY_CONFIG.miniGame.successSubtitle}
              </p>

              <button
                type="button"
                onClick={() => smoothScrollToId("letter", { duration: 1100, offset: 18 })}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-3 text-sm font-medium text-white shadow-md transition hover:scale-105"
              >
                <Sparkles className="h-4 w-4" />
                <span>ลงไปเปิดซองจดหมายกันเลย</span>
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
