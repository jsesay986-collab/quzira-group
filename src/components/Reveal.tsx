"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/* Fades content in once as it scrolls into view.
   Content is visible by default, so nothing is lost if JavaScript is off,
   and the effect is skipped for visitors who prefer reduced motion. */
export default function Reveal({ children, className = "", delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"initial" | "hidden" | "shown">("initial");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inView = el.getBoundingClientRect().top < window.innerHeight * 0.92;
    if (reduce || inView) {
      setState("shown");
      return;
    }

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const motion =
    state === "initial"
      ? ""
      : `transition duration-700 ease-out ${
          state === "hidden" ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
        }`;

  return (
    <div
      ref={ref}
      className={`${motion} ${className}`}
      style={state === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}