"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const A = ["WhatsApp", "✺", "TikTok", "✺", "Instagram", "✺"];
const B = ["Klik", "★", "Ikuti", "★", "Ngobrol", "★"];

function Row({ items }: { items: string[] }) {
  // diulang supaya pita cukup panjang
  return (
    <>
      {[...items, ...items, ...items].map((t, i) => (
        <span key={i}>{t}</span>
      ))}
    </>
  );
}

/** Dua pita miring yang bergeser berlawanan arah mengikuti scroll. */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 };
        gsap.fromTo(".band.one", { xPercent: 0 }, { xPercent: -42, ease: "none", scrollTrigger: st });
        gsap.fromTo(".band.two", { xPercent: -42 }, { xPercent: 0, ease: "none", scrollTrigger: st });
      });
    },
    { scope: root }
  );

  return (
    <div className="band-zone" ref={root} aria-hidden="true">
      <div className="band one">
        <Row items={A} />
      </div>
      <div className="band two">
        <Row items={B} />
      </div>
    </div>
  );
}
