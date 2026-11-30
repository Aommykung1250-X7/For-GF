"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { STORY_CONFIG } from "@/data/story";

/**
 * Gentle dreamy Rhodes / music-box chord loop (Dmaj7 -> Am7 -> Gmaj7 -> Bbmaj7)
 * Plays automatically as a graceful fallback when `/music/best-part.mp3` hasn't been added yet.
 */
class DreamyFallbackSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private step = 0;
  private isPlaying = false;
  private isMuted = false;

  // Warm romantic chord progression inspired by mellow R&B / Best Part mood
  private chords: number[][] = [
    [293.66, 369.99, 440.0, 554.37], // Dmaj7
    [220.0, 329.63, 392.0, 493.88], // Am9
    [196.0, 293.66, 369.99, 493.88], // Gmaj7
    [233.08, 349.23, 440.0, 523.25], // Bbmaj9
  ];

  private playChord(freqs: number[]) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1150, now);

      const startTime = now + idx * 0.085;
      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.exponentialRampToValueAtTime(0.065, startTime + 0.18);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 3.4);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + 3.5);
    });
  }

  public start() {
    if (this.isPlaying) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.7;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    this.isPlaying = true;
    this.playChord(this.chords[this.step % this.chords.length]);
    this.step += 1;

    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playChord(this.chords[this.step % this.chords.length]);
      this.step += 1;
    }, 3200);
  }

  public pause() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.7, this.ctx.currentTime, 0.05);
    }
  }

  public destroy() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export function VinylMusicPlayer({
  externalStartTrigger,
}: {
  externalStartTrigger: number;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<DreamyFallbackSynth | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    synthRef.current = new DreamyFallbackSynth();
    return () => {
      synthRef.current?.destroy();
    };
  }, []);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (audio && !useFallbackSynth) {
      try {
        audio.volume = isMuted ? 0 : 0.65;
        await audio.play();
        setIsPlaying(true);
        return;
      } catch {
        // If mp3 is missing or failed to load, seamlessly switch to dreamy synth
        setUseFallbackSynth(true);
      }
    }
    synthRef.current?.setMuted(isMuted);
    synthRef.current?.start();
    setIsPlaying(true);
  }, [isMuted, useFallbackSynth]);

  const pausePlayback = useCallback(() => {
    audioRef.current?.pause();
    synthRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }, [isPlaying, pausePlayback, startPlayback]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.volume = nextMuted ? 0 : 0.65;
    }
    synthRef.current?.setMuted(nextMuted);
  }, [isMuted]);

  // Trigger start when Hero CTA "เปิดสมุดความทรงจำ" is clicked
  useEffect(() => {
    if (externalStartTrigger > 0 && !isPlaying) {
      startPlayback();
      setExpanded(true);
    }
  }, [externalStartTrigger, isPlaying, startPlayback]);

  return (
    <div className="fixed right-4 bottom-4 z-50 flex items-end gap-2 sm:right-6 sm:bottom-6">
      <audio
        ref={audioRef}
        src={STORY_CONFIG.music.audioSrc}
        loop
        preload="metadata"
        onError={() => setUseFallbackSynth(true)}
      />

      <motion.div
        layout
        className="coquette-glass relative flex items-center gap-2.5 rounded-full p-2 pr-3 shadow-[0_14px_34px_-10px_rgba(219,108,151,0.42)]"
      >
        {/* Floating music notes when playing */}
        <AnimatePresence>
          {isPlaying && !isMuted && (
            <>
              <motion.span
                initial={{ opacity: 0, y: 4, x: 0, scale: 0.7 }}
                animate={{ opacity: [0, 1, 0], y: -28, x: -10, scale: 1 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                className="pointer-events-none absolute -top-2 left-5 text-xs text-rose-400"
              >
                ♪
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 4, x: 0, scale: 0.7 }}
                animate={{ opacity: [0, 1, 0], y: -34, x: 10, scale: 1.05 }}
                transition={{
                  duration: 2.5,
                  delay: 0.9,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute -top-2 left-8 text-xs text-pink-400"
              >
                ♫
              </motion.span>
            </>
          )}
        </AnimatePresence>

        {/* Spinning Pink Vinyl Record Button */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "หยุดเพลง" : "เปิดเพลง"}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300"
        >
          {/* Vinyl Disc */}
          <div
            className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-pink-200/80 bg-[radial-gradient(circle_at_center,#2d1822_0%,#3f2130_28%,#27131d_30%,#3d202e_56%,#211018_58%,#361c29_100%)] shadow-inner ${
              isPlaying ? "animate-vinyl" : "animate-vinyl-paused"
            }`}
          >
            {/* Groove sheen */}
            <div className="pointer-events-none absolute inset-1 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute inset-2.5 rounded-full border border-white/10" />
            {/* Pink Coquette Center Label */}
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 to-rose-400 shadow-xs">
              <div className="h-1.5 w-1.5 rounded-full bg-white/95" />
            </div>
          </div>

          {/* Cute Mini Tonearm */}
          <motion.div
            animate={{ rotate: isPlaying ? 24 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="pointer-events-none absolute -top-0.5 -right-0.5 origin-top-right"
          >
            <div className="h-2 w-2 rounded-full bg-pink-300 ring-2 ring-white" />
            <div className="ml-0.5 h-5 w-[2px] rotate-12 rounded-full bg-pink-300/90" />
          </motion.div>
        </button>

        {/* Track Info */}
        <div
          onClick={() => setExpanded((prev) => !prev)}
          className="cursor-pointer select-none pr-1"
        >
          <div className="flex items-center gap-1.5">
            <Music2 className="h-3 w-3 text-rose-400" />
            <p className="max-w-[125px] truncate text-xs font-semibold text-[#4a2334] sm:max-w-[165px]">
              {STORY_CONFIG.music.title}
            </p>
          </div>
          <p className="max-w-[125px] truncate text-[10px] text-[#8a5b6f] sm:max-w-[165px]">
            {STORY_CONFIG.music.artist}
          </p>
        </div>

        {/* Play/Pause + Mute Buttons */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "หยุดชั่วคราว" : "เล่นเพลง"}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-rose-400 text-white shadow-sm transition hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            )}
          </button>

          <AnimatePresence>
            {(expanded || isPlaying) && (
              <motion.button
                initial={{ opacity: 0, width: 0, scale: 0.7 }}
                animate={{ opacity: 1, width: 32, scale: 1 }}
                exit={{ opacity: 0, width: 0, scale: 0.7 }}
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "เปิดเสียง" : "ปิดเสียง"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-pink-200/80 bg-white/90 text-[#7c3d58] transition hover:bg-pink-50"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
