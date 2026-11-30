/**
 * Silky-smooth eased scroll helper (cancels cleanly if user touches or wheels).
 */
export function smoothScrollToId(
  elementId: string,
  options?: { duration?: number; offset?: number }
) {
  const target = document.getElementById(elementId);
  if (!target) return;

  const duration = options?.duration ?? 1150;
  const offset = options?.offset ?? 18;

  const startY = window.scrollY;
  const targetRect = target.getBoundingClientRect();
  // Aim for the first visual card inside the section if present, else section top
  const firstChildCard = target.querySelector<HTMLElement>("[data-scroll-anchor]");
  const anchorTop = firstChildCard
    ? firstChildCard.getBoundingClientRect().top
    : targetRect.top;

  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;
  const destinationY = Math.min(
    Math.max(0, startY + anchorTop - offset),
    Math.max(0, maxScroll)
  );
  const distance = destinationY - startY;

  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;
  let cancelled = false;
  let rafId = 0;

  const cancel = () => {
    cancelled = true;
    window.cancelAnimationFrame(rafId);
    cleanup();
  };

  const cleanup = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
    window.removeEventListener("keydown", cancel);
  };

  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  window.addEventListener("keydown", cancel, { passive: true });

  // Soft dreamy easeInOutCubic
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (cancelled) return;
    if (startTime === null) startTime = timestamp;

    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo({
      top: startY + distance * eased,
      behavior: "instant" as ScrollBehavior,
    });

    if (progress < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      cleanup();
    }
  };

  rafId = window.requestAnimationFrame(step);
}
