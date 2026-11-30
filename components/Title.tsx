"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  /** Kata yang dibungkus *bintang* diberi stabilo (marker). */
  text: string;
  as?: "h1" | "h2";
  className?: string;
  /** "scrub": muncul per kata mengikuti scroll. "load": langsung saat halaman dibuka. */
  mode?: "scrub" | "load";
};

export default function Title({ text, as = "h2", className = "", mode = "scrub" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const Tag = as;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const words = el.querySelectorAll<HTMLElement>(".word");
      const from = { yPercent: 118, rotate: 8, opacity: 0 };
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (mode === "load") {
          gsap.fromTo(words, from, {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power4.out",
            stagger: 0.1,
            delay: 0.15,
          });
        } else {
          gsap.fromTo(words, from, {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            ease: "none",
            stagger: 0.14,
            scrollTrigger: { trigger: el, start: "top 92%", end: "top 40%", scrub: 0.6 },
          });
        }
      });
    },
    { scope: ref, dependencies: [text, mode] }
  );

  return (
    <Tag ref={ref} className={`display ${className}`} aria-label={text.replace(/\*/g, "")}>
      {(text.match(/\S+/g) ?? []).map((raw, i) => {
        // Izinkan tanda baca berada setelah penutup marker: *tempat*.
        const match = raw.match(/^\*([^*]+)\*(.*)$/);
        const marked = Boolean(match);
        const word = match ? match[1] : raw;
        const suffix = match ? match[2] : "";
        return (
          <span key={i} aria-hidden="true">
            <span className={`word-wrap ${marked ? "mark" : ""}`}>
              <span className="word">{word}</span>
            </span>{suffix}{" "}
          </span>
        );
      })}
    </Tag>
  );
}
