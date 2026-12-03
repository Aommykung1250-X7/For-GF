"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Loader2,
  Music2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { STORY_CONFIG } from "@/data/story";

export interface VinylMusicPlayerHandle {
  playFromGesture: () => void;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    elementId: string,
    config: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTGlobal> | null = null;

function loadYouTubeIframeAPI(): Promise<YTGlobal> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser only"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTGlobal>((resolve) => {
    const existingCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      existingCallback?.();
      if (window.YT) resolve(window.YT);
    };

    if (
      !document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      )
    ) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export const VinylMusicPlayer = forwardRef<VinylMusicPlayerHandle>(
  function VinylMusicPlayer(_props, ref) {
    const reactId = useId().replace(/:/g, "");
    const playerContainerId = `yt-best-part-${reactId}`;

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const hasLocalMp3Ref = useRef(false);

    const playerRef = useRef<YTPlayerInstance | null>(null);
    const ytReadyRef = useRef(false);
    const pendingPlayRef = useRef(false);
    const fallbackCheckTimerRef = useRef<number | null>(null);
    const autoOpenedForTapRef = useRef(false);

    const [isPlaying, setIsPlaying] = useState(false);
    const [isBuffering, setIsBuffering] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [hasLocalMp3, setHasLocalMp3] = useState(false);
    const [showMiniVideo, setShowMiniVideo] = useState(false);
    const [needsDirectTapHint, setNeedsDirectTapHint] = useState(false);

    const videoId = STORY_CONFIG.music.youtubeVideoId;

    // 1) Check if local MP3 exists (best 100% iOS Safari reliability!)
    useEffect(() => {
      let active = true;
      fetch(STORY_CONFIG.music.audioSrc, { method: "HEAD" })
        .then((res) => {
          if (!active) return;
          const ok =
            res.ok &&
            (res.headers.get("content-type")?.includes("audio") ||
              res.headers.get("content-type")?.includes("octet-stream") ||
              STORY_CONFIG.music.audioSrc.endsWith(".mp3"));
          hasLocalMp3Ref.current = Boolean(ok);
          setHasLocalMp3(Boolean(ok));
        })
        .catch(() => {
          if (!active) return;
          hasLocalMp3Ref.current = false;
          setHasLocalMp3(false);
        });
      return () => {
        active = false;
      };
    }, []);

    // 2) Initialize YouTube IFrame Player as fallback when local MP3 is not present
    useEffect(() => {
      if (hasLocalMp3) return;
      let mounted = true;

      loadYouTubeIframeAPI()
        .then((YT) => {
          if (!mounted) return;
          const container = document.getElementById(playerContainerId);
          if (!container) return;

          const player = new YT.Player(playerContainerId, {
            videoId,
            width: "100%",
            height: "100%",
            playerVars: {
              autoplay: 0,
              controls: 1,
              rel: 0,
              modestbranding: 1,
              playsinline: 1,
              loop: 1,
              playlist: videoId,
              enablejsapi: 1,
              origin: window.location.origin,
            },
            events: {
              onReady: (event) => {
                if (!mounted) return;
                playerRef.current = event.target;
                ytReadyRef.current = true;
                event.target.setVolume(75);
                if (pendingPlayRef.current) {
                  pendingPlayRef.current = false;
                  event.target.playVideo();
                }
              },
              onStateChange: (event) => {
                if (!mounted) return;
                const state = event.data;
                if (state === YT.PlayerState.PLAYING) {
                  setIsPlaying(true);
                  setIsBuffering(false);
                  setNeedsDirectTapHint(false);
                  if (fallbackCheckTimerRef.current) {
                    window.clearTimeout(fallbackCheckTimerRef.current);
                    fallbackCheckTimerRef.current = null;
                  }
                  // Auto-tuck mini video back down cleanly once iOS direct tap succeeds
                  if (autoOpenedForTapRef.current) {
                    autoOpenedForTapRef.current = false;
                    window.setTimeout(() => {
                      if (mounted) setShowMiniVideo(false);
                    }, 900);
                  }
                } else if (state === YT.PlayerState.PAUSED) {
                  setIsPlaying(false);
                  setIsBuffering(false);
                } else if (state === YT.PlayerState.BUFFERING) {
                  setIsBuffering(true);
                } else if (state === YT.PlayerState.ENDED) {
                  event.target.playVideo();
                }
              },
              onError: () => {
                if (!mounted) return;
                setIsBuffering(false);
                setIsPlaying(false);
                setShowMiniVideo(true);
                setNeedsDirectTapHint(true);
              },
            },
          });
          playerRef.current = player;
        })
        .catch(() => {});

      return () => {
        mounted = false;
        if (fallbackCheckTimerRef.current) {
          window.clearTimeout(fallbackCheckTimerRef.current);
        }
        try {
          playerRef.current?.destroy();
        } catch {
          // ignore cleanup error
        }
        playerRef.current = null;
        ytReadyRef.current = false;
      };
    }, [hasLocalMp3, playerContainerId, videoId]);

    const startPlayback = useCallback(() => {
      // Mode A: Native local MP3 (instant on iPhone Safari!)
      if (hasLocalMp3Ref.current && audioRef.current) {
        audioRef.current.muted = isMuted;
        audioRef.current.volume = 0.75;
        const playPromise = audioRef.current.play();
        if (playPromise) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setIsBuffering(false);
            })
            .catch(() => {
              setIsPlaying(false);
              setIsBuffering(false);
            });
        } else {
          setIsPlaying(true);
        }
        return;
      }

      // Mode B: YouTube IFrame API
      setIsBuffering(true);
      if (ytReadyRef.current && playerRef.current) {
        if (isMuted) {
          playerRef.current.mute();
        } else {
          playerRef.current.unMute();
          playerRef.current.setVolume(75);
        }
        playerRef.current.playVideo();
      } else {
        pendingPlayRef.current = true;
      }

      // If iOS Safari blocks hidden cross-origin YouTube playback, show mini player fast (1.4s)
      if (fallbackCheckTimerRef.current) {
        window.clearTimeout(fallbackCheckTimerRef.current);
      }
      fallbackCheckTimerRef.current = window.setTimeout(() => {
        const currentState = playerRef.current?.getPlayerState?.();
        if (currentState !== 1) {
          setIsBuffering(false);
          autoOpenedForTapRef.current = true;
          setShowMiniVideo(true);
          setNeedsDirectTapHint(true);
        }
      }, 1400);
    }, [isMuted]);

    const pausePlayback = useCallback(() => {
      pendingPlayRef.current = false;
      if (fallbackCheckTimerRef.current) {
        window.clearTimeout(fallbackCheckTimerRef.current);
        fallbackCheckTimerRef.current = null;
      }
      if (hasLocalMp3Ref.current && audioRef.current) {
        audioRef.current.pause();
      } else {
        playerRef.current?.pauseVideo();
      }
      setIsPlaying(false);
      setIsBuffering(false);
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
      if (hasLocalMp3Ref.current && audioRef.current) {
        audioRef.current.muted = nextMuted;
      } else if (playerRef.current) {
        if (nextMuted) {
          playerRef.current.mute();
        } else {
          playerRef.current.unMute();
          playerRef.current.setVolume(75);
        }
      }
    }, [isMuted]);

    // Expose synchronous gesture-safe play for Hero CTA button
    useImperativeHandle(
      ref,
      () => ({
        playFromGesture: () => {
          if (!isPlaying) {
            startPlayback();
          }
        },
      }),
      [isPlaying, startPlayback]
    );

    return (
      <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        {/* Native Audio Element (automatically used when public/music/best-part.mp3 exists) */}
        <audio
          ref={audioRef}
          src={hasLocalMp3 ? STORY_CONFIG.music.audioSrc : undefined}
          loop
          playsInline
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Persistent YouTube Player Wrapper (only mounted when no local MP3) */}
        {!hasLocalMp3 && (
          <div
            className={
              showMiniVideo
                ? "coquette-glass w-[250px] overflow-hidden rounded-2xl p-2 shadow-[0_18px_38px_-10px_rgba(219,108,151,0.45)] transition-all duration-300 sm:w-[280px]"
                : "pointer-events-none fixed right-2 bottom-2 -z-10 h-[120px] w-[213px] opacity-[0.001]"
            }
          >
            {showMiniVideo && (
              <div className="mb-1.5 flex items-center justify-between px-1">
                <span className="font-hand text-[11px] font-medium text-rose-500">
                  {needsDirectTapHint
                    ? "แตะปุ่ม ▶ บนคลิป 1 ทีเพื่อเปิดเสียงนะ 🎶"
                    : "Best Part — กำลังเล่น 🎀"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    autoOpenedForTapRef.current = false;
                    setShowMiniVideo(false);
                    setNeedsDirectTapHint(false);
                  }}
                  aria-label="ซ่อนหน้าต่างวิดีโอ"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-pink-100/80 text-rose-500 hover:bg-pink-200/80"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
            <div
              className={
                showMiniVideo
                  ? "aspect-video w-full overflow-hidden rounded-xl bg-pink-100"
                  : "h-full w-full"
              }
            >
              <div id={playerContainerId} className="h-full w-full" />
            </div>
          </div>
        )}

        {/* Main Coquette Spinning Vinyl Pill */}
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
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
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
            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-pink-200/80 bg-[radial-gradient(circle_at_center,#2d1822_0%,#3f2130_28%,#27131d_30%,#3d202e_56%,#211018_58%,#361c29_100%)] shadow-inner ${
                isPlaying ? "animate-vinyl" : "animate-vinyl-paused"
              }`}
            >
              <div className="pointer-events-none absolute inset-1 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute inset-2.5 rounded-full border border-white/10" />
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
          <button
            type="button"
            onClick={() => {
              if (!hasLocalMp3) {
                autoOpenedForTapRef.current = false;
                setShowMiniVideo((prev) => !prev);
              } else {
                togglePlay();
              }
            }}
            className="cursor-pointer pr-1 text-left select-none focus:outline-none"
            title={
              hasLocalMp3
                ? "แตะเพื่อเล่น/หยุดเพลง"
                : "แตะเพื่อเปิด/ซ่อนหน้าต่าง YouTube"
            }
          >
            <div className="flex items-center gap-1.5">
              <Music2 className="h-3 w-3 shrink-0 text-rose-400" />
              <p className="max-w-[118px] truncate text-xs font-semibold leading-normal text-[#4a2334] sm:max-w-[155px]">
                {STORY_CONFIG.music.title}
              </p>
              {!hasLocalMp3 &&
                (showMiniVideo ? (
                  <ChevronDown className="h-3 w-3 text-pink-400" />
                ) : (
                  <ChevronUp className="h-3 w-3 text-pink-400" />
                ))}
            </div>
            <p className="max-w-[125px] truncate text-[10px] leading-normal text-[#8a5b6f] sm:max-w-[165px]">
              {STORY_CONFIG.music.artist}
            </p>
          </button>

          {/* Play/Pause + Mute Buttons */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "หยุดชั่วคราว" : "เล่นเพลง"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-rose-400 text-white shadow-sm transition hover:scale-105 active:scale-95"
            >
              {isBuffering ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              )}
            </button>

            <AnimatePresence>
              {(isPlaying || showMiniVideo) && (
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
);
