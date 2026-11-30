"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Title from "./Title";
import { WA_CHAT } from "@/lib/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // masuk
        gsap.from(".topbar > *", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 });
        gsap.from(".hero .lead", { y: 30, opacity: 0, duration: 0.9, delay: 0.9, ease: "power3.out" });
        gsap.from(".hero .chip.status", { scale: 0.6, rotate: -8, opacity: 0, duration: 0.7, delay: 0.5, ease: "back.out(2)" });
        gsap.from(".shape", { scale: 0, rotate: -40, opacity: 0, duration: 1, delay: 0.4, ease: "back.out(1.6)", stagger: 0.12 });
        gsap.from(".badge", { scale: 0, rotate: 90, duration: 0.9, delay: 1.2, ease: "back.out(1.8)" });

        // parallax: tiap bentuk bergerak dengan kecepatan beda
        gsap.utils.toArray<HTMLElement>(".shape").forEach((el) => {
          const speed = Number(el.dataset.speed ?? 0.2);
          gsap.to(el, {
            yPercent: -120 * speed,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
        });
        // bintang berputar mengikuti scroll
        gsap.to(".shape.star svg", {
          rotate: 220,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        // isi hero sedikit tertinggal lalu memudar
        gsap.to(".hero-body", {
          yPercent: 14,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        // lencana "scroll" berputar sepanjang halaman
        gsap.to(".badge svg", {
          rotate: 720,
          ease: "none",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root}>
      <div className="wrap topbar">
        <span className="brand">
          <i>V</i> eqsvsall
        </span>
        <a className="btn green" href={WA_CHAT} target="_blank" rel="noopener noreferrer">
          Chat gue ↗
        </a>
      </div>

      <div className="shape circle" data-speed="0.35" />
      <div className="shape block" data-speed="0.6" />
      <div className="shape star" data-speed="0.25">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <polygon
            points="50,4 61,36 96,36 67,57 78,92 50,71 22,92 33,57 4,36 39,36"
            fill="#FFE27A"
            stroke="#111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="shape squiggle" data-speed="0.45">
        <svg viewBox="0 0 200 50" aria-hidden="true">
          <path
            d="M6 25 Q 27 -5 48 25 T 90 25 T 132 25 T 174 25 T 196 25"
            fill="none"
            stroke="#111"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="wrap hero-body">
        <span className="chip status">
          <span className="dot" /> online & siap dihubungi
        </span>
        <Title as="h1" mode="load" text="Semua link gue, *satu* tempat." />
        <p className="lead">
          WhatsApp Channel, TikTok, dan Instagram. Pilih jalurnya, tinggal klik, nggak perlu nyari-nyari lagi.
        </p>
      </div>

      <div className="badge" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <path id="circ" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
          </defs>
          <text>
            <textPath href="#circ" textLength="446" lengthAdjust="spacing">
              SCROLL • SCROLL • SCROLL •
            </textPath>
          </text>
          <text x="100" y="114" textAnchor="middle" fontSize="40">
            ↓
          </text>
        </svg>
      </div>
    </section>
  );
}
