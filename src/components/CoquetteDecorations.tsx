"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import React from "react";
import { smoothScrollToId } from "@/lib/smoothScroll";

export function SatinBow({
  className = "w-20 h-14",
  color = "#f48fb1",
  highlight = "#ffd6e7",
  shadow = "#d86492",
}: {
  className?: string;
  color?: string;
  highlight?: string;
  shadow?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Ribbon Tail */}
      <path
        d="M55 42C45 55 32 68 20 79C27 77 33 74 39 76C45 64 52 53 58 45"
        fill={shadow}
        opacity="0.88"
      />
      <path
        d="M56 41C46 53 35 65 24 75C30 73 35 71 39 72C45 62 52 52 58 44"
        fill={color}
      />

      {/* Right Ribbon Tail */}
      <path
        d="M65 42C75 55 88 68 100 79C93 77 87 74 81 76C75 64 68 53 62 45"
        fill={shadow}
        opacity="0.88"
      />
      <path
        d="M64 41C74 53 85 65 96 75C90 73 85 71 81 72C75 62 68 52 62 44"
        fill={color}
      />

      {/* Left Bow Loop */}
      <path
        d="M57 38C45 18 22 10 12 22C3 33 13 52 33 50C45 49 52 44 57 41Z"
        fill={color}
        stroke={shadow}
        strokeWidth="1.4"
      />
      <path
        d="M52 37C41 24 24 19 18 26C13 32 19 42 32 42C41 42 48 40 52 38Z"
        fill={highlight}
        opacity="0.6"
      />

      {/* Right Bow Loop */}
      <path
        d="M63 38C75 18 98 10 108 22C117 33 107 52 87 50C75 49 68 44 63 41Z"
        fill={color}
        stroke={shadow}
        strokeWidth="1.4"
      />
      <path
        d="M68 37C79 24 96 19 102 26C107 32 101 42 88 42C79 42 72 40 68 38Z"
        fill={highlight}
        opacity="0.6"
      />

      {/* Center Knot */}
      <rect
        x="51"
        y="30"
        width="18"
        height="17"
        rx="7.5"
        fill={shadow}
      />
      <rect
        x="52.5"
        y="31.5"
        width="15"
        height="13.5"
        rx="6.5"
        fill={color}
      />
      <ellipse cx="58" cy="36" rx="4" ry="2.2" fill={highlight} opacity="0.7" />
    </svg>
  );
}

export function SparkleIcon({
  className = "w-5 h-5 text-pink-400",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5C12.5 7.2 16.8 11.5 22.5 12C16.8 12.5 12.5 16.8 12 22.5C11.5 16.8 7.2 12.5 1.5 12C7.2 11.5 11.5 7.2 12 1.5Z" />
    </svg>
  );
}

export function LaceDivider({ label }: { label?: string }) {
  return (
    <div className="my-4 flex items-center justify-center gap-3 text-pink-300 select-none">
      <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent via-pink-300/80 to-pink-300" />
      <SparkleIcon className="w-3.5 h-3.5 text-pink-300" />
      {label ? (
        <span className="font-serif italic text-sm tracking-widest text-pink-400/90 px-1">
          {label}
        </span>
      ) : (
        <SatinBow className="w-10 h-7" />
      )}
      <SparkleIcon className="w-3.5 h-3.5 text-pink-300" />
      <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent via-pink-300/80 to-pink-300" />
    </div>
  );
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  sway: number;
  kind: "petal" | "sparkle" | "heart";
}

const PETALS: PetalSpec[] = [
  { id: 1, left: "6%", size: 15, delay: 0, duration: 15, sway: 28, kind: "petal" },
  { id: 2, left: "16%", size: 11, delay: 3.5, duration: 18, sway: -22, kind: "sparkle" },
  { id: 3, left: "27%", size: 14, delay: 7, duration: 16, sway: 32, kind: "petal" },
  { id: 4, left: "39%", size: 12, delay: 2, duration: 19, sway: -25, kind: "heart" },
  { id: 5, left: "52%", size: 16, delay: 5.5, duration: 17, sway: 24, kind: "petal" },
  { id: 6, left: "64%", size: 10, delay: 9, duration: 15, sway: -20, kind: "sparkle" },
  { id: 7, left: "76%", size: 15, delay: 1.5, duration: 20, sway: 30, kind: "petal" },
  { id: 8, left: "87%", size: 13, delay: 6, duration: 16, sway: -28, kind: "heart" },
  { id: 9, left: "94%", size: 14, delay: 4, duration: 18, sway: -18, kind: "petal" },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -40, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ["0vh", "108vh"],
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4],
            opacity: [0, 0.72, 0.72, 0],
            rotate: [0, 140, 290],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: p.left, position: "absolute", top: -30 }}
        >
          {p.kind === "petal" && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C16 4 20 9 19 15C18 19 14 22 12 22C10 22 6 19 5 15C4 9 8 4 12 2Z"
                fill="#fbcfe8"
                opacity="0.85"
              />
              <path
                d="M12 2C13 6 14 11 12 22"
                stroke="#f48fb1"
                strokeWidth="0.9"
                opacity="0.5"
              />
            </svg>
          )}
          {p.kind === "sparkle" && (
            <SparkleIcon className="w-3.5 h-3.5 text-pink-300/80" />
          )}
          {p.kind === "heart" && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#f9a8d4" opacity="0.65">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

const SECTIONS = [
  { id: "hero", label: "หน้าปก" },
  { id: "counter", label: "เวลาของเรา" },
  { id: "story", label: "เรื่องราวทีละหน้า" },
  { id: "gallery", label: "รวมรูปโพลารอยด์" },
  { id: "open-when", label: "การ์ดตอนคิดถึง" },
  { id: "minigame", label: "คำถามพิเศษ" },
  { id: "letter", label: "จดหมายสุดท้าย" },
];

export function ScrollRibbonProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = React.useState("hero");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top Satin Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-pink-100/70 backdrop-blur-sm">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-pink-300 via-rose-400 to-pink-400"
          style={{ scaleX }}
        />
      </div>

      {/* Desktop Chapter Dots */}
      <nav
        aria-label="สารบัญหน้า"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-pink-200/70 bg-white/70 px-2 py-3 shadow-sm backdrop-blur-md lg:flex"
      >
        {SECTIONS.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToId(section.id, { duration: 1050, offset: 20 });
              }}
              title={section.label}
              className="group relative flex items-center justify-center"
            >
              <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-pink-200/80 bg-white/95 px-2.5 py-1 text-xs font-medium text-[#6d354d] opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100 group-hover:-translate-x-0.5">
                {section.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-3 w-3 bg-rose-400 ring-4 ring-pink-200/80"
                    : "h-2 w-2 bg-pink-200 group-hover:bg-pink-300"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
