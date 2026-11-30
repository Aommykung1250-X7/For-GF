"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Quote } from "lucide-react";
import React, { useRef } from "react";
import { STORY_CONFIG } from "@/data/story";
import { LaceDivider, SparkleIcon } from "./CoquetteDecorations";
import { LightboxPhotoItem, PolaroidPhoto } from "./PolaroidPhoto";

export function StoryChaptersSection({
  onOpenPhotos,
}: {
  onOpenPhotos: (photos: LightboxPhotoItem[], startIndex?: number) => void;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="story"
      className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="font-serif text-base italic tracking-wider text-rose-400">
          {STORY_CONFIG.chaptersHeading.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[#4a2334] sm:text-4xl">
          {STORY_CONFIG.chaptersHeading.title}
        </h2>
        <p className="mt-3 text-sm text-[#7b495e] sm:text-base">
          {STORY_CONFIG.chaptersHeading.subtitle}
        </p>
        <LaceDivider />
      </motion.div>

      {/* Scroll-linked Ribbon Timeline */}
      <div ref={timelineRef} className="relative mt-14 sm:mt-20">
        {/* Background Dashed Track (Desktop center) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-[2px] -translate-x-1/2 border-l-2 border-dashed border-pink-200/90 md:block"
        />

        {/* Animated Solid Pink Ribbon Fill */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY }}
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-[3px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-pink-300 via-rose-400 to-pink-300 md:block"
        />

        <div className="space-y-20 sm:space-y-28">
          {STORY_CONFIG.chapters.map((chapter, index) => {
            const isEven = index % 2 === 0;
            const chapterLightboxItems: LightboxPhotoItem[] = [
              {
                id: `${chapter.id}-a`,
                src: chapter.photo.src,
                caption: chapter.photo.caption,
                dateStamp: chapter.photo.dateStamp,
                note: chapter.description,
                placeholderTheme: chapter.photo.placeholderTheme,
                placeholderEmoji: chapter.photo.placeholderEmoji,
              },
              ...(chapter.extraPhoto
                ? [
                    {
                      id: `${chapter.id}-b`,
                      src: chapter.extraPhoto.src,
                      caption: chapter.extraPhoto.caption,
                      dateStamp: chapter.extraPhoto.dateStamp,
                      note: chapter.description,
                      placeholderTheme: chapter.extraPhoto.placeholderTheme,
                      placeholderEmoji: chapter.extraPhoto.placeholderEmoji,
                    },
                  ]
                : []),
            ];

            return (
              <div
                key={chapter.id}
                className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                {/* Center Timeline Heart Node (Desktop) */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-pink-200 bg-white shadow-md md:flex"
                >
                  <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
                </motion.div>

                {/* Polaroid Column (supports 1 or 2 photos per chapter) */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: isEven ? -42 : 42,
                    rotate: chapter.extraPhoto ? 0 : chapter.photo.tilt * 1.4,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    rotate: 0,
                  }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className={`mx-auto w-full ${
                    chapter.extraPhoto ? "max-w-[400px]" : "max-w-[330px]"
                  } ${isEven ? "md:order-1" : "md:order-2"}`}
                >
                  {chapter.extraPhoto ? (
                    <div className="relative flex items-start justify-center px-1 pt-2 pb-4">
                      <div className="z-10 -mr-4 w-[54%] sm:-mr-5">
                        <PolaroidPhoto
                          src={chapter.photo.src}
                          caption={chapter.photo.caption}
                          dateStamp={chapter.photo.dateStamp}
                          tilt={chapter.photo.tilt}
                          tapeStyle={chapter.photo.tapeStyle}
                          placeholderTheme={chapter.photo.placeholderTheme}
                          placeholderEmoji={chapter.photo.placeholderEmoji}
                          size="sm"
                          onClick={() => onOpenPhotos(chapterLightboxItems, 0)}
                        />
                      </div>
                      <div className="z-20 -ml-4 mt-8 w-[54%] sm:-ml-5 sm:mt-10">
                        <PolaroidPhoto
                          src={chapter.extraPhoto.src}
                          caption={chapter.extraPhoto.caption}
                          dateStamp={chapter.extraPhoto.dateStamp}
                          tilt={chapter.extraPhoto.tilt}
                          tapeStyle={chapter.extraPhoto.tapeStyle}
                          placeholderTheme={chapter.extraPhoto.placeholderTheme}
                          placeholderEmoji={chapter.extraPhoto.placeholderEmoji}
                          showBow={index === 0}
                          size="sm"
                          onClick={() => onOpenPhotos(chapterLightboxItems, 1)}
                        />
                      </div>
                    </div>
                  ) : (
                    <PolaroidPhoto
                      src={chapter.photo.src}
                      caption={chapter.photo.caption}
                      dateStamp={chapter.photo.dateStamp}
                      tilt={chapter.photo.tilt}
                      tapeStyle={chapter.photo.tapeStyle}
                      placeholderTheme={chapter.photo.placeholderTheme}
                      placeholderEmoji={chapter.photo.placeholderEmoji}
                      showBow={index === 0 || index === 3}
                      size="lg"
                      onClick={() => onOpenPhotos(chapterLightboxItems, 0)}
                    />
                  )}
                </motion.div>

                {/* Diary Story Card Column */}
                <motion.div
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={isEven ? "md:order-2" : "md:order-1"}
                >
                  <div className="coquette-glass relative rounded-[28px] p-6 sm:p-8">
                    {/* Floating Sticker */}
                    <motion.span
                      animate={{ rotate: [-6, 6, -6] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -top-5 -right-3 flex h-12 w-12 items-center justify-center rounded-full border border-pink-200/80 bg-white text-2xl shadow-sm"
                    >
                      {chapter.sticker}
                    </motion.span>

                    {/* Chapter Header */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full bg-pink-100/90 px-3 py-1 font-serif text-xs font-semibold italic text-rose-500">
                        {chapter.englishLabel}
                      </span>
                      <span className="text-xs font-medium text-[#98647a]">
                        • {chapter.dateLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold leading-snug text-[#4a2334] sm:text-2xl">
                      {chapter.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#6b3c50] sm:text-[15px] sm:leading-loose">
                      {chapter.description}
                    </p>

                    {/* Handwritten Scrapbook Quote Box */}
                    <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-dashed border-pink-200/90 bg-pink-50/55 px-4 py-3">
                      <Quote className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" />
                      <p className="font-hand text-xs leading-relaxed text-[#7c3d58] sm:text-sm">
                        {chapter.quote}
                      </p>
                    </div>

                    <SparkleIcon className="pointer-events-none absolute right-5 bottom-4 h-4 w-4 text-pink-300/80" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
