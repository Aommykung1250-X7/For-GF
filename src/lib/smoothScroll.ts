/**
 * Silky-smooth eased scroll helper optimized for iOS Safari & mobile browsers.
 * Cancels cleanly if the user actively scrolls with finger/wheel after initiation.
 */
export function smoothScrollToId(
  elementId: string,
  options?: { duration?: number; offset?: number }
) {
  const target = document.getElementById(elementId);
  if (!target) return;

  const duration = options?.duration ?? 850;
  const offset = options?.offset ?? 18;

  const startY = window.scrollY || window.pageYOffset;
  const firstChildAnchor = target.querySelector<HTMLElement>(
    "[data-scroll-anchor]"
  );
  const anchorTop = firstChildAnchor
    ? firstChildAnchor.getBoundingClientRect().top
    : target.getBoundingClientRect().top;

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const destinationY = Math.min(
    Math.max(0, startY + anchorTop - offset),
    maxScroll
  );
  const distance = destinationY - startY;

  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;
  let cancelled = false;
  let rafId = 0;
  let listenersAttached = false;

  const cleanup = () => {
    if (!listenersAttached) return;
    listenersAttached = false;
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchmove", cancel);
    window.removeEventListener("keydown", cancel);
  };

  const cancel = () => {
    cancelled = true;
    window.cancelAnimationFrame(rafId);
    cleanup();
  };

  // Use touchmove (not touchstart) + slight delay so tapping the button never cancels its own scroll
  const attachTimer = window.setTimeout(() => {
    if (cancelled) return;
    listenersAttached = true;
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchmove", cancel, { passive: true });
    window.addEventListener("keydown", cancel, { passive: true });
  }, 80);

  // Smooth gentle easeInOutCubic
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (cancelled) return;
    if (startTime === null) startTime = timestamp;

    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, Math.round(startY + distance * eased));

    if (progress < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      window.clearTimeout(attachTimer);
      cleanup();
    }
  };

  rafId = window.requestAnimationFrame(step);
}
