"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { STEPS } from "@/lib/links";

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

/** Judul dengan kata dicoret (strike), stiker berputar masuk, dan kartu langkah yang berotasi saat scroll. */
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
            scrollTrigger: { trigger: ".strike-sec h2", start: "top 90%", end: "top 45%", scrub: 0.6 },
          }
        );

        // garis coret menyapu dari kiri ke kanan
        gsap.to(".strike-line", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".strike-sec h2", start: "top 50%", end: "top 25%", scrub: 0.5 },
        });

        // stiker berputar masuk
        gsap.fromTo(
          ".sticker",
          { rotate: -30, scale: 0, opacity: 0 },
          {
            rotate: -3,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: "back.out(2)",
            scrollTrigger: { trigger: ".sticker", start: "top 88%", toggleActions: "play none none reverse" },
          }
        );

        // kartu langkah: masuk dari samping sambil berotasi
        gsap.utils.toArray<HTMLElement>(".step").forEach((el, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            el,
            { x: 90 * dir, rotate: 9 * dir, opacity: 0 },
            {
              x: 0,
              rotate: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 96%", end: "top 66%", scrub: 0.7 },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="sec strike-sec" ref={root} id="alur">
      <div className="wrap">
        <span className="kicker">alur</span>
        <h2 className="display" aria-label="bukan sekadar link biasa.">
          <W>bukan</W>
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

        <ol className="steps">
          {STEPS.map((s) => (
            <li className="step" key={s.no}>
              <span className="step-no" aria-hidden="true">
                {s.no}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
