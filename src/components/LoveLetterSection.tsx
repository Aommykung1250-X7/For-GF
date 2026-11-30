"use client";

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Lock, MailOpen, RotateCcw, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { STORY_CONFIG } from "@/data/story";
import { smoothScrollToId } from "@/lib/smoothScroll";
import { LaceDivider, SatinBow, SparkleIcon } from "./CoquetteDecorations";

type EnvelopeStage = "closed" | "opening" | "opened";

function fireRomanticPetals() {
  const colors = ["#f472b6", "#fb7185", "#fbcfe8", "#f9a8d4", "#ffe4e6", "#ffffff"];

  let emojiShapes: confetti.Shape[] = [];
  try {
    if (typeof confetti.shapeFromText === "function") {
      emojiShapes = [
        confetti.shapeFromText({ text: "💗", scalar: 2 }),
        confetti.shapeFromText({ text: "🌸", scalar: 2 }),
        confetti.shapeFromText({ text: "🎀", scalar: 1.8 }),
      ];
    }
  } catch {
    emojiShapes = [];
  }

  // Left & Right pink petal cannons
  confetti({
    particleCount: 45,
    angle: 60,
    spread: 68,
    origin: { x: 0.08, y: 0.65 },
    colors,
  });

  confetti({
    particleCount: 45,
    angle: 120,
    spread: 68,
    origin: { x: 0.92, y: 0.65 },
    colors,
  });

  // Floating Hearts & Sakura Blossom burst
  if (emojiShapes.length > 0) {
    confetti({
      particleCount: 28,
      spread: 95,
      scalar: 1.6,
      gravity: 0.65,
      ticks: 240,
      origin: { x: 0.5, y: 0.58 },
      shapes: emojiShapes,
    });
  }

  window.setTimeout(() => {
    confetti({
      particleCount: 55,
      spread: 110,
      gravity: 0.75,
      origin: { x: 0.5, y: 0.52 },
      colors,
    });
  }, 320);
}

export function LoveLetterSection({ unlocked }: { unlocked: boolean }) {
  const [stage, setStage] = useState<EnvelopeStage>("closed");
  const [shakeLocked, setShakeLocked] = useState(false);
  const [hugCount, setHugCount] = useState(0);

  const handleEnvelopeClick = () => {
    if (!unlocked) {
      setShakeLocked(true);
      window.setTimeout(() => setShakeLocked(false), 550);
      return;
    }
    if (stage === "closed") {
      setStage("opening");
      fireRomanticPetals();
      window.setTimeout(() => {
        setStage("opened");
      }, 950);
    }
  };

  const handleSendHug = () => {
    setHugCount((prev) => prev + 1);
    let heartShapes: confetti.Shape[] | undefined;
    try {
      if (typeof confetti.shapeFromText === "function") {
        heartShapes = [
          confetti.shapeFromText({ text: "💗", scalar: 2 }),
          confetti.shapeFromText({ text: "🫂", scalar: 2 }),
          confetti.shapeFromText({ text: "🌸", scalar: 1.8 }),
        ];
      }
    } catch {
      heartShapes = undefined;
    }
    confetti({
      particleCount: 24,
      spread: 75,
      scalar: 1.4,
      gravity: 0.7,
      origin: { y: 0.78 },
      colors: ["#f472b6", "#fb7185", "#fbcfe8", "#fda4af"],
      ...(heartShapes ? { shapes: heartShapes } : {}),
    });
  };

  const isOpening = stage === "opening";

  return (
    <section
      id="letter"
      className="relative z-10 mx-auto max-w-4xl px-4 pt-16 pb-28 sm:px-6 sm:pt-24 sm:pb-36"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-xl text-center"
      >
        <p className="font-serif text-base italic tracking-wider text-rose-400">
          {STORY_CONFIG.loveLetter.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[#4a2334] sm:text-4xl">
          {STORY_CONFIG.loveLetter.title}
        </h2>
        <LaceDivider label="sealed with love" />
      </motion.div>

      {/* Envelope Stage */}
      <div className="mt-10 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {stage !== "opened" ? (
            <motion.div
              key="envelope-stage"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -16 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              {/* Interactive 3D Coquette Envelope */}
              <motion.button
                type="button"
                onClick={handleEnvelopeClick}
                animate={
                  shakeLocked
                    ? { x: [-8, 8, -6, 6, -3, 3, 0] }
                    : isOpening
                    ? { y: 12, scale: 1.03 }
                    : { y: [0, -6, 0] }
                }
                transition={
                  shakeLocked
                    ? { duration: 0.45 }
                    : isOpening
                    ? { duration: 0.5 }
                    : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                }
                whileHover={unlocked && !isOpening ? { scale: 1.04 } : {}}
                whileTap={!isOpening ? { scale: 0.98 } : {}}
                aria-label="เปิดซองจดหมาย"
                className="group perspective-1200 relative mt-10 w-[300px] cursor-pointer focus:outline-none sm:w-[390px]"
              >
                {/* Soft Glowing Pink Aura */}
                <div
                  className={`pointer-events-none absolute -inset-6 rounded-full blur-2xl transition-opacity duration-500 ${
                    unlocked
                      ? "bg-pink-300/50 opacity-95 group-hover:opacity-100"
                      : "bg-pink-200/25 opacity-60"
                  }`}
                />

                {/* Envelope Wrapper (overflow-visible so flap + rising letter emerge gracefully!) */}
                <div className="relative h-[205px] w-full rounded-2xl border-2 border-pink-300/80 bg-gradient-to-br from-[#ffe2ee] via-[#ffd3e6] to-[#ffc2dc] shadow-[0_24px_50px_-16px_rgba(208,82,135,0.45)] sm:h-[250px]">
                  {/* Rising Stationery Letter Inside Envelope */}
                  <motion.div
                    initial={{ y: 12, opacity: 0.95 }}
                    animate={
                      isOpening
                        ? { y: -105, opacity: 1, scale: 1.03 }
                        : { y: 12, opacity: 0.95, scale: 1 }
                    }
                    transition={{
                      delay: isOpening ? 0.28 : 0,
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute inset-x-5 top-3 z-10 h-36 rounded-xl border border-pink-200 bg-[#fffdfb] px-5 pt-4 text-left shadow-md sm:h-44"
                  >
                    <div className="flex items-center justify-between border-b border-dashed border-pink-200 pb-2">
                      <span className="font-hand text-xs font-bold text-rose-500">
                        {STORY_CONFIG.loveLetter.greeting}
                      </span>
                      <span className="text-xs">🎀</span>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="h-2 w-11/12 rounded-full bg-pink-100" />
                      <div className="h-2 w-4/5 rounded-full bg-pink-100/80" />
                      <div className="h-2 w-3/4 rounded-full bg-pink-100/70" />
                    </div>
                  </motion.div>

                  {/* Envelope Front Pocket Overlay */}
                  <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl">
                    {/* Left Fold Triangle */}
                    <div
                      className="absolute inset-y-0 left-0 w-1/2 bg-[#ffd6e7]"
                      style={{ clipPath: "polygon(0 0, 100% 52%, 0 100%)" }}
                    />
                    {/* Right Fold Triangle */}
                    <div
                      className="absolute inset-y-0 right-0 w-1/2 bg-[#ffcee2]"
                      style={{ clipPath: "polygon(100% 0, 0 52%, 100% 100%)" }}
                    />
                    {/* Bottom Fold Pocket */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#f9b9d4] to-[#ffd8e8]"
                      style={{ clipPath: "polygon(0 100%, 50% 18%, 100% 100%)" }}
                    />

                    {/* Address Label Bottom Left */}
                    <div className="absolute bottom-3 left-4 text-left sm:bottom-4 sm:left-5">
                      <p className="font-hand text-xs font-semibold text-[#6e2d49] sm:text-sm">
                        {STORY_CONFIG.loveLetter.envelopeTo}
                      </p>
                      <p className="font-hand text-[10px] text-[#9b5270] sm:text-xs">
                        {STORY_CONFIG.loveLetter.envelopeFrom}
                      </p>
                    </div>
                  </div>

                  {/* 3D Animated Top Triangular Flap */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={{ rotateX: isOpening ? -175 : 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      transformOrigin: "top center",
                    }}
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[58%] rounded-t-2xl bg-gradient-to-b from-[#ffb8d5] to-[#ffd6e7] drop-shadow-[0_6px_10px_rgba(182,70,118,0.2)] ${
                      isOpening ? "z-0" : "z-30"
                    }`}
                  />

                  {/* Center Heart Wax Seal */}
                  <motion.div
                    animate={
                      isOpening
                        ? { scale: 1.5, opacity: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.28 }}
                    className="absolute top-[52%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div
                      className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-pink-100 shadow-[0_8px_20px_rgba(196,61,116,0.45)] transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16 ${
                        unlocked
                          ? "bg-gradient-to-br from-[#ef6699] to-[#d4447b]"
                          : "bg-gradient-to-br from-[#d99ab4] to-[#b87692]"
                      }`}
                    >
                      {unlocked ? (
                        <Heart className="h-6 w-6 fill-pink-50 text-pink-50 sm:h-7 sm:w-7" />
                      ) : (
                        <Lock className="h-5 w-5 text-pink-50 sm:h-6 sm:w-6" />
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Top Ribbon Bow */}
                <motion.div
                  animate={isOpening ? { y: -24, opacity: 0 } : { y: 0, opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute -top-7 left-1/2 z-40 -translate-x-1/2"
                >
                  <SatinBow className="h-12 w-18 drop-shadow-sm" />
                </motion.div>
              </motion.button>

              {/* Status Hint below Envelope */}
              <div className="mt-7 text-center">
                {unlocked ? (
                  <motion.button
                    type="button"
                    disabled={isOpening}
                    onClick={handleEnvelopeClick}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ec6d9e] to-[#e0568c] px-6 py-3 text-sm font-medium text-white shadow-[0_12px_28px_-8px_rgba(224,86,140,0.55)] disabled:opacity-75"
                  >
                    <MailOpen className="h-4 w-4" />
                    <span>
                      {isOpening
                        ? "กำลังเปิดซองจดหมาย..."
                        : STORY_CONFIG.loveLetter.tapToOpenLabel}
                    </span>
                  </motion.button>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <p className="font-hand max-w-md rounded-full border border-pink-200/80 bg-white/80 px-5 py-2 text-xs text-[#8a4d66] shadow-xs sm:text-sm">
                      {STORY_CONFIG.loveLetter.lockedHint}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        smoothScrollToId("minigame", { duration: 1000, offset: 20 })
                      }
                      className="text-xs font-medium text-rose-400 underline decoration-pink-300 underline-offset-4 hover:text-rose-500"
                    >
                      เลื่อนกลับไปตอบคำถามด้านบน ☝️
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            /* Opened Stationery Love Letter */
            <motion.div
              key="letter-opened"
              initial={{ opacity: 0, y: 75, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.94 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl"
            >
              <div className="letter-stationery relative rounded-[28px] px-6 py-10 sm:px-12 sm:py-14">
                {/* Delicate Inner Pink Frame */}
                <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-pink-200/75" />

                {/* Top Satin Bow */}
                <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2">
                  <SatinBow className="h-14 w-22 drop-shadow-sm" />
                </div>

                {/* Corner Sparkles */}
                <SparkleIcon className="pointer-events-none absolute top-6 right-6 h-5 w-5 text-pink-300" />
                <SparkleIcon className="pointer-events-none absolute bottom-6 left-6 h-4 w-4 text-rose-300" />

                {/* Date & Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-pink-200/90 pb-4">
                  <span className="font-serif text-sm italic text-rose-400">
                    Letter to P&apos;Toon
                  </span>
                  <span className="font-hand text-xs text-[#9b6178]">
                    {STORY_CONFIG.loveLetter.date}
                  </span>
                </div>

                {/* Greeting */}
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="font-hand mt-7 text-xl font-bold text-rose-500 sm:text-2xl"
                >
                  {STORY_CONFIG.loveLetter.greeting}
                </motion.h3>

                {/* Paragraphs */}
                <div className="mt-6 space-y-5">
                  {STORY_CONFIG.loveLetter.paragraphs.map((para, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + idx * 0.12, duration: 0.55 }}
                      className="font-hand text-[15px] leading-[36px] text-[#4e2638] sm:text-base sm:leading-[36px]"
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                {/* Closing & Signature */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.95 }}
                  className="mt-10 border-t border-dashed border-pink-200/90 pt-6 text-right"
                >
                  <p className="font-hand text-sm text-[#8a516a]">
                    {STORY_CONFIG.loveLetter.closing}
                  </p>
                  <p className="font-hand mt-1 text-xl font-bold text-rose-500 sm:text-2xl">
                    {STORY_CONFIG.loveLetter.signature}
                  </p>
                </motion.div>

                {/* Interactive Hug Button + Fold Back */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.05 }}
                  className="mt-9 flex flex-col items-center gap-3"
                >
                  <motion.button
                    type="button"
                    onClick={handleSendHug}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ec6d9e] via-[#f284b0] to-[#e45f93] px-7 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_-8px_rgba(228,95,147,0.55)]"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{STORY_CONFIG.loveLetter.hugButtonText} 🫂💗</span>
                  </motion.button>

                  {hugCount > 0 && (
                    <motion.p
                      key={hugCount}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="font-hand text-sm font-medium text-rose-500"
                    >
                      ได้รับกอดจากพี่ตูนแล้ว {hugCount} ครั้ง! หายเหนื่อยเลย 🥰💕
                    </motion.p>
                  )}

                  <button
                    type="button"
                    onClick={() => setStage("closed")}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#9b6b80] transition hover:text-rose-500"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>พับจดหมายเก็บใส่ซอง</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sweet Romantic Footer */}
      <footer className="mt-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/70 bg-white/75 px-5 py-2 text-xs text-[#8a516a] shadow-xs backdrop-blur-xs">
          <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
          <span className="font-hand">{STORY_CONFIG.senderSignOff}</span>
        </div>
        <p className="font-serif mt-3 text-xs italic text-pink-400/90">
          Made with all my heart for P&apos;Toon • Since Feb 13, 2026
        </p>
      </footer>
    </section>
  );
}
