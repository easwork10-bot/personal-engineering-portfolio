import { useEffect, useRef, useState, type RefObject } from "react";

const engagementThreshold = 60_000;
const maxIdleInterval = 10_000;

export function useSnabbprovEngagement(
  stage: RefObject<HTMLDivElement | null>,
  activeWorker: string | undefined,
) {
  const [inView, setInView] = useState(false);
  const total = useRef(0);
  const started = useRef<number | null>(null);

  function bankEngagement() {
    if (started.current === null) return;
    total.current += Math.min(performance.now() - started.current, maxIdleInterval);
    started.current = null;
  }

  useEffect(() => {
    if (!stage.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry?.isIntersecting ?? false),
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [stage]);

  useEffect(() => {
    if (!activeWorker || (!inView && typeof IntersectionObserver !== "undefined")) return;

    function trackVisibility() {
      if (document.hidden) bankEngagement();
      else started.current ??= performance.now();
    }

    trackVisibility();
    document.addEventListener("visibilitychange", trackVisibility);
    return () => {
      document.removeEventListener("visibilitychange", trackVisibility);
      bankEngagement();
    };
  }, [activeWorker, inView]);

  return () => {
    const wasEngaging = started.current !== null;
    bankEngagement();
    if (wasEngaging && !document.hidden) started.current = performance.now();
    return total.current >= engagementThreshold;
  };
}
