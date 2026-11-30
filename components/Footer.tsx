"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Title from "./Title";
import { WA_CHAT } from "@/lib/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".foot .fade", {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".foot .fade", start: "top 92%", once: true },
        });
        // teks raksasa miring bergeser pelan (parallax)
        gsap.fromTo(
          ".foot h2",
          { rotate: 3 },
          {
            rotate: -2,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <footer className="foot" ref={root}>
      <div className="wrap">
        <Title text="ayo *ngobrol.*" />
        <p className="fade">ada pertanyaan atau mau kerja bareng? langsung chat aja lewat whatsapp.</p>
        <a className="btn green fade" href={WA_CHAT} target="_blank" rel="noopener noreferrer" style={{ color: "#111" }}>
          buka whatsapp ↗
        </a>
        <div className="foot-details fade" aria-label="ringkasan website">
          <span>whatsapp</span>
          <span>instagram</span>
          <span>tiktok</span>
          <span>always connected ✳</span>
        </div>
        <div className="foot-divider fade" />
        <small className="fade">© 2026 eqsvsall · semua link gue, satu tempat.</small>
      </div>
    </footer>
  );
}
