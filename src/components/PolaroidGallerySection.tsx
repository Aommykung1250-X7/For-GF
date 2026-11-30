"use client";

import { motion } from "framer-motion";
import { Shuffle, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { STORY_CONFIG } from "@/data/story";
import { LaceDivider } from "./CoquetteDecorations";
import { LightboxPhotoItem, PolaroidPhoto } from "./PolaroidPhoto";

const TILT_PRESETS = [
  [-4, 3, -2.5, 4, -3, 2, -3.5, 3.5, -1.5],
  [3, -4, 2.5, -3, 4, -2.5, 2, -3, 3.5],
  [-2, 2, -4, 2.5, -1.5, 3.5, -2.5, 2, -3.5],
];

export function PolaroidGallerySection({
  onOpenGalleryAt,
}: {
  onOpenGalleryAt: (photos: LightboxPhotoItem[], index: number) => void;
}) {
  const [presetIndex, setPresetIndex] = useState(0);

  const lightboxPhotos: LightboxPhotoItem[] = STORY_CONFIG.galleryPhotos.map(
    (p) => ({
      id: p.id,
      src: p.src,
      caption: p.caption,
      dateStamp: p.dateStamp,
      note: p.note,
      placeholderTheme: p.placeholderTheme,
      placeholderEmoji: p.placeholderEmoji,
    })
  );

  return (
    <section
      id="gallery"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="font-serif text-base italic tracking-wider text-rose-400">
          {STORY_CONFIG.galleryHeading.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[#4a2334] sm:text-4xl">
          {STORY_CONFIG.galleryHeading.title}
        </h2>
        <p className="mt-3 text-sm text-[#7b495e] sm:text-base">
          {STORY_CONFIG.galleryHeading.subtitle}
        </p>

        <div className="mt-5 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() =>
              setPresetIndex((prev) => (prev + 1) % TILT_PRESETS.length)
            }
            className="inline-flex items-center gap-2 rounded-full border border-pink-200/90 bg-white/85 px-4 py-2 text-xs font-medium text-[#7c3d58] shadow-xs transition hover:bg-pink-50"
          >
            <Shuffle className="h-3.5 w-3.5 text-rose-400" />
            <span>เขย่ามุมรูปโพลารอยด์เล่น 🎀</span>
          </motion.button>
        </div>

        <LaceDivider />
      </motion.div>

      {/* Scrapbook Polaroid Wall Container */}
      <div className="relative mt-10 rounded-[36px] border border-pink-200/60 bg-gradient-to-b from-white/55 via-pink-50/45 to-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xs sm:p-10">
        {/* Cute Corner Ribbon String Accent */}
        <div className="pointer-events-none absolute top-4 left-6 flex items-center gap-1.5 text-xs text-pink-400/80">
          <Sparkles className="h-3.5 w-3.5" />
          <span className="font-serif italic">Our Memory Wall</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-9 lg:grid-cols-3">
          {STORY_CONFIG.galleryPhotos.map((photo, index) => {
            const currentTilt =
              TILT_PRESETS[presetIndex][index] ?? photo.tilt;

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 28, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <PolaroidPhoto
                  src={photo.src}
                  caption={photo.caption}
                  dateStamp={photo.dateStamp}
                  tilt={currentTilt}
                  tapeStyle={photo.tapeStyle}
                  placeholderTheme={photo.placeholderTheme}
                  placeholderEmoji={photo.placeholderEmoji}
                  showBow={index === 0 || index === 4 || index === 8}
                  onClick={() => onOpenGalleryAt(lightboxPhotos, index)}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
