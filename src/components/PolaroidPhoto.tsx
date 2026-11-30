"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { SatinBow, SparkleIcon } from "./CoquetteDecorations";

export type TapeStyle = "gingham" | "polka" | "blush" | "cream";
export type PlaceholderTheme = "rose" | "peach" | "lavender" | "strawberry";

export interface LightboxPhotoItem {
  id: string;
  src: string;
  caption: string;
  dateStamp: string;
  note?: string;
  placeholderTheme: PlaceholderTheme;
  placeholderEmoji: string;
}

const TAPE_CLASS: Record<TapeStyle, string> = {
  gingham: "washi-gingham",
  polka: "washi-polka",
  blush: "washi-blush",
  cream: "washi-cream",
};

const PLACEHOLDER_GRADIENT: Record<PlaceholderTheme, string> = {
  rose: "from-[#ffe4ef] via-[#ffd3e6] to-[#fce7f3]",
  peach: "from-[#fff0ea] via-[#ffdbe5] to-[#ffe4ef]",
  lavender: "from-[#f8e7ff] via-[#fde2f3] to-[#ffe8f2]",
  strawberry: "from-[#ffe0ea] via-[#ffc9dc] to-[#fff1f5]",
};

function PhotoContent({
  src,
  alt,
  placeholderTheme,
  placeholderEmoji,
  compact = false,
}: {
  src: string;
  alt: string;
  placeholderTheme: PlaceholderTheme;
  placeholderEmoji: string;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const fileName = src.split("/").pop() ?? src;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[4px] bg-pink-50">
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${PLACEHOLDER_GRADIENT[placeholderTheme]} p-4 text-center`}
        >
          {/* Delicate inner film frame */}
          <div className="pointer-events-none absolute inset-2.5 rounded-sm border border-white/75 border-dashed" />

          <SparkleIcon className="absolute top-4 right-4 h-4 w-4 text-white/90" />
          <SparkleIcon className="absolute bottom-5 left-4 h-3 w-3 text-pink-400/60" />

          <motion.span
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className={compact ? "text-3xl" : "text-5xl drop-shadow-sm"}
          >
            {placeholderEmoji}
          </motion.span>

          {!compact && (
            <div className="mt-3 flex flex-col items-center gap-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 text-[11px] font-medium text-[#8a4d66] shadow-xs backdrop-blur-xs">
                <Camera className="h-3 w-3 text-pink-400" />
                พื้นที่ใส่รูปของเรา
              </span>
              <span className="font-mono text-[10px] text-[#9b667c]/75">
                photos/{fileName}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Subtle warm romantic vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rose-900/8 via-transparent to-white/10" />
    </div>
  );
}

export function PolaroidPhoto({
  src,
  caption,
  dateStamp,
  tilt = 0,
  tapeStyle = "gingham",
  placeholderTheme = "rose",
  placeholderEmoji = "🎀",
  onClick,
  size = "md",
  showBow = false,
}: {
  src: string;
  caption: string;
  dateStamp?: string;
  tilt?: number;
  tapeStyle?: TapeStyle;
  placeholderTheme?: PlaceholderTheme;
  placeholderEmoji?: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  showBow?: boolean;
}) {
  const paddingClass =
    size === "sm"
      ? "p-2 pb-6"
      : size === "lg"
      ? "p-3.5 pb-11 sm:p-4 sm:pb-12"
      : "p-3 pb-9";

  return (
    <motion.div
      whileHover={{
        rotate: 0,
        y: -8,
        scale: 1.03,
        transition: { type: "spring", stiffness: 280, damping: 20 },
      }}
      whileTap={{ scale: 0.98 }}
      style={{ rotate: tilt }}
      onClick={onClick}
      className={`group polaroid-card relative rounded-[6px] transition-shadow duration-300 hover:shadow-[0_24px_48px_-14px_rgba(219,108,151,0.34)] ${paddingClass} ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      {/* Washi Tape on Top */}
      <div
        className={`pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] opacity-90 shadow-xs ${TAPE_CLASS[tapeStyle]}`}
      />

      {showBow && (
        <div className="pointer-events-none absolute -top-5 -right-4 z-20 rotate-12">
          <SatinBow className="h-9 w-12" />
        </div>
      )}

      {/* Photo Aspect Area */}
      <div className="aspect-[4/4.3] w-full overflow-hidden rounded-[4px]">
        <PhotoContent
          src={src}
          alt={caption}
          placeholderTheme={placeholderTheme}
          placeholderEmoji={placeholderEmoji}
          compact={size === "sm"}
        />
      </div>

      {/* Handwritten Polaroid Caption */}
      <div className="mt-2 flex items-center justify-between gap-2 px-1">
        <p
          className={`font-hand truncate py-1 font-medium leading-relaxed text-[#5a2b40] ${
            size === "sm" ? "text-xs" : "text-sm sm:text-base"
          }`}
        >
          {caption}
        </p>
        {dateStamp && size !== "sm" && (
          <span className="shrink-0 font-serif text-[11px] italic tracking-wider text-pink-400">
            {dateStamp}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function PolaroidLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: {
  photos: LightboxPhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % photos.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#3a1627]/55 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="polaroid-card relative w-full max-w-md rounded-2xl p-4 pb-6 sm:p-5 sm:pb-7"
          >
            {/* Decorative Top Bow */}
            <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2">
              <SatinBow className="h-12 w-16" />
            </div>

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดรูปภาพ"
              className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#6d354d] shadow-sm transition hover:bg-pink-100"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Main Photo */}
            <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xl">
              <PhotoContent
                src={activePhoto.src}
                alt={activePhoto.caption}
                placeholderTheme={activePhoto.placeholderTheme}
                placeholderEmoji={activePhoto.placeholderEmoji}
              />
            </div>

            {/* Back-of-photo Handwritten Note */}
            <div className="mt-4 px-1 text-center">
              <div className="flex items-center justify-center gap-2">
                <span className="font-serif text-xs italic tracking-widest text-pink-400">
                  {activePhoto.dateStamp}
                </span>
                <Heart className="h-3 w-3 fill-pink-400 text-pink-400" />
              </div>
              <h4 className="font-hand mt-1 text-lg font-semibold text-[#4a2334]">
                {activePhoto.caption}
              </h4>
              {activePhoto.note && (
                <p className="font-hand mt-2 rounded-xl border border-pink-100 bg-pink-50/70 px-4 py-2.5 text-sm leading-relaxed text-[#703b52]">
                  “{activePhoto.note}”
                </p>
              )}
            </div>

            {/* Navigation */}
            {photos.length > 1 && (
              <div className="mt-4 flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + photos.length) % photos.length)
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#6d354d] transition hover:bg-pink-50"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  รูปก่อนหน้า
                </button>
                <span className="font-serif text-xs italic text-pink-400">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                  className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#6d354d] transition hover:bg-pink-50"
                >
                  รูปถัดไป
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
