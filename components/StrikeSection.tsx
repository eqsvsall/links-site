"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function W({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="word-wrap">
        <span className="word">{children}</span>
      </span>{" "}
    </>
  );
}

/** Teks dicoret (strike), stiker berputar masuk, dan chip yang berotasi saat scroll. */
export default function StrikeSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>(".strike-sec .word");

        // judul muncul per kata mengikuti scroll
        gsap.fromTo(
          words,
          { yPercent: 118, rotate: 8, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            ease: "none",
            stagger: 0.14,
            scrollTrigger: { trigger: ".strike-sec h2", start: "top 90%", end: "top 40%", scrub: 0.6 },
          }
        );

        // garis coret menyapu dari kiri ke kanan
        gsap.to(".strike-line", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".strike-sec h2", start: "top 45%", end: "top 20%", scrub: 0.5 },
        });

        // stiker berputar masuk
        gsap.fromTo(
          ".sticker",
          { rotate: -32, scale: 0, opacity: 0 },
          {
            rotate: -4,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: "back.out(2.2)",
            scrollTrigger: { trigger: ".sticker", start: "top 85%", toggleActions: "play none none reverse" },
          }
        );

        // chip langkah: masuk dari samping sambil berotasi
        gsap.utils.toArray<HTMLElement>(".step").forEach((el, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            el,
            { x: 140 * dir, rotate: 14 * dir, opacity: 0 },
            {
              x: 0,
              rotate: (i - 1) * 3,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 95%", end: "top 62%", scrub: 0.7 },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="strike-sec" ref={root}>
      <div className="wrap">
        <h2 className="display" aria-label="Bukan sekadar link biasa.">
          <W>Bukan</W>
          <span className="word-wrap">
            <span className="word strike-word">
              sekadar
              <i className="strike-line" />
            </span>
          </span>{" "}
          <W>link</W>
          <W>biasa.</W>
        </h2>
        <span className="sticker">langsung ke jalurnya</span>

        <div className="steps">
          <span className="step">Klik</span>
          <span className="step">Ikuti</span>
          <span className="step">Ngobrol</span>
        </div>
      </div>
    </section>
  );
}
