"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Heart, Sparkles } from "lucide-react";
import React, { useRef } from "react";
import { STORY_CONFIG } from "@/data/story";
import { LaceDivider, SatinBow, SparkleIcon } from "./CoquetteDecorations";
import { LightboxPhotoItem, PolaroidPhoto } from "./PolaroidPhoto";

export function HeroSection({
  onStartStory,
  onOpenPhoto,
}: {
  onStartStory: () => void;
  onOpenPhoto?: (photo: LightboxPhotoItem) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const leftPhotoY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const rightPhotoY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const coverPhotos: LightboxPhotoItem[] = STORY_CONFIG.hero.floatingPhotos.map(
    (p, idx) => ({
      id: `cover-${idx + 1}`,
      src: p.src,
      caption: p.caption,
      dateStamp: idx === 0 ? "COVER #01" : "13.02.69",
      placeholderTheme: p.placeholderTheme,
      placeholderEmoji: p.placeholderEmoji,
    })
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20"
    >
      {/* Dreamy Aura Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200/45 blur-[100px]"
      />

      {/* Floating Decorative Polaroid - Left (Desktop xl+) */}
      <motion.div
        style={{ y: leftPhotoY }}
        initial={{ opacity: 0, x: -50, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: -8 }}
        transition={{ duration: 1, delay: 0.45, ease: "easeOut" }}
        className="absolute top-28 left-[5%] z-20 hidden w-44 xl:block"
      >
        <PolaroidPhoto
          src={STORY_CONFIG.hero.floatingPhotos[0].src}
          caption={STORY_CONFIG.hero.floatingPhotos[0].caption}
          placeholderTheme={STORY_CONFIG.hero.floatingPhotos[0].placeholderTheme}
          placeholderEmoji={STORY_CONFIG.hero.floatingPhotos[0].placeholderEmoji}
          tapeStyle="gingham"
          tilt={-7}
          size="sm"
          onClick={onOpenPhoto ? () => onOpenPhoto(coverPhotos[0]) : undefined}
        />
      </motion.div>

      {/* Floating Decorative Polaroid - Right (Desktop xl+) */}
      <motion.div
        style={{ y: rightPhotoY }}
        initial={{ opacity: 0, x: 50, rotate: 10 }}
        animate={{ opacity: 1, x: 0, rotate: 7 }}
        transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        className="absolute right-[5%] bottom-28 z-20 hidden w-44 xl:block"
      >
        <PolaroidPhoto
          src={STORY_CONFIG.hero.floatingPhotos[1].src}
          caption={STORY_CONFIG.hero.floatingPhotos[1].caption}
          placeholderTheme={STORY_CONFIG.hero.floatingPhotos[1].placeholderTheme}
          placeholderEmoji={STORY_CONFIG.hero.floatingPhotos[1].placeholderEmoji}
          tapeStyle="polka"
          tilt={6}
          size="sm"
          onClick={onOpenPhoto ? () => onOpenPhoto(coverPhotos[1]) : undefined}
        />
      </motion.div>

      {/* Center Coquette Scrapbook Cover Card */}
      <motion.div
        style={{ y: cardY, opacity: cardOpacity }}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="coquette-glass relative z-20 mx-auto w-full max-w-2xl rounded-[32px] px-6 py-12 text-center sm:px-12 sm:py-16"
      >
        {/* Delicate Inner Lace Border */}
        <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-dashed border-pink-300/60" />

        {/* Top Satin Bow Crest */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: -12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 210, damping: 16, delay: 0.15 }}
          className="absolute -top-9 left-1/2 -translate-x-1/2"
        >
          <SatinBow className="h-16 w-24 drop-shadow-[0_6px_12px_rgba(224,90,141,0.28)]" />
        </motion.div>

        {/* Corner Sparkles */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.8, repeat: Infinity }}
          className="absolute top-7 right-7"
        >
          <SparkleIcon className="h-5 w-5 text-pink-300" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.95, 0.5] }}
          transition={{ duration: 3.3, delay: 0.8, repeat: Infinity }}
          className="absolute bottom-7 left-7"
        >
          <SparkleIcon className="h-4 w-4 text-rose-300" />
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-serif text-base italic tracking-wider text-rose-400 sm:text-lg"
        >
          {STORY_CONFIG.hero.eyebrow}
        </motion.p>

        {/* Date Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.32 }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-pink-200/80 bg-white/85 px-4 py-1.5 text-xs font-medium text-[#8a4d66] shadow-xs"
        >
          <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
          <span>{STORY_CONFIG.hero.dateBadge}</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-5 text-4xl font-semibold leading-[1.45] tracking-normal text-[#4a2334] sm:text-6xl"
        >
          <span>{STORY_CONFIG.hero.titlePrefix} </span>
          <span className="text-pink-shimmer font-hand font-bold">
            {STORY_CONFIG.hero.titleName}
          </span>
          <span className="ml-2 inline-block align-middle text-3xl sm:text-4xl">
            🎀
          </span>
        </motion.h1>

        <LaceDivider label="for you, always" />

        {/* Mobile & Tablet Cover Polaroid Pair (visible on screens below xl) */}
        <div className="mt-6 mb-3 flex items-center justify-center gap-0 xl:hidden">
          <motion.div
            initial={{ opacity: 0, x: -24, rotate: -10 }}
            animate={{ opacity: 1, x: 0, rotate: -6, y: [0, -4, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.42 },
              x: { duration: 0.7, delay: 0.42 },
              y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="z-10 -mr-3 w-[136px] sm:w-[162px]"
          >
            <PolaroidPhoto
              src={STORY_CONFIG.hero.floatingPhotos[0].src}
              caption={STORY_CONFIG.hero.floatingPhotos[0].caption}
              placeholderTheme={STORY_CONFIG.hero.floatingPhotos[0].placeholderTheme}
              placeholderEmoji={STORY_CONFIG.hero.floatingPhotos[0].placeholderEmoji}
              tapeStyle="gingham"
              tilt={-6}
              size="sm"
              onClick={onOpenPhoto ? () => onOpenPhoto(coverPhotos[0]) : undefined}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 6, y: [0, 4, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.52 },
              x: { duration: 0.7, delay: 0.52 },
              y: { duration: 4, delay: 0.4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="z-20 -ml-3 mt-4 w-[136px] sm:w-[162px]"
          >
            <PolaroidPhoto
              src={STORY_CONFIG.hero.floatingPhotos[1].src}
              caption={STORY_CONFIG.hero.floatingPhotos[1].caption}
              placeholderTheme={STORY_CONFIG.hero.floatingPhotos[1].placeholderTheme}
              placeholderEmoji={STORY_CONFIG.hero.floatingPhotos[1].placeholderEmoji}
              tapeStyle="polka"
              tilt={6}
              size="sm"
              onClick={onOpenPhoto ? () => onOpenPhoto(coverPhotos[1]) : undefined}
            />
          </motion.div>
        </div>

        {/* Heartfelt Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52 }}
          className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#714156] sm:text-base sm:leading-loose"
        >
          {STORY_CONFIG.hero.subtitle}
        </motion.p>

        {/* Primary CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="mt-9 flex flex-col items-center gap-3"
        >
          <motion.button
            type="button"
            onClick={onStartStory}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#ec6d9e] via-[#f083ae] to-[#e45f93] px-8 py-4 text-sm font-medium text-white shadow-[0_14px_30px_-8px_rgba(228,95,147,0.55)] transition hover:shadow-[0_18px_36px_-8px_rgba(228,95,147,0.7)] sm:text-base"
          >
            <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            <span>{STORY_CONFIG.hero.ctaText}</span>
            <span className="text-base">💌</span>
          </motion.button>

          <p className="text-[11px] text-[#9b6b80]">
            กดปุ่มเพื่อเปิดเพลง Best Part คลอเบาๆ แล้วค่อยๆ เลื่อนอ่านไปด้วยกันนะ 🎶
          </p>
        </motion.div>

        {/* Gentle Scroll Cue */}
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-8 flex justify-center text-pink-300"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
