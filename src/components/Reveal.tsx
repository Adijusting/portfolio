import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/** Last-resort reveal: IntersectionObserver can be throttled or paused indefinitely. */
const FAILSAFE_MS = 4000;

/** Fades content in with an 8px rise, once, when it enters the viewport. */
export default function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Content must never stay invisible: skip the effect when it cannot be observed
    // or would not animate (no IO, reduced motion, hidden/backgrounded page).
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof IntersectionObserver === "undefined" || reduced || document.visibilityState === "hidden") {
      setVisible(true);
      return;
    }

    // Already on screen at mount? Show it immediately instead of fading in late.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);

    const failsafe = window.setTimeout(() => {
      setVisible(true);
      observer.disconnect();
    }, FAILSAFE_MS);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className ?? ""}`} data-visible={visible}>
      {children}
    </div>
  );
}
