"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SiGithub, SiGreensock, SiNextdotjs, SiReact, SiTypescript, SiVercel } from "react-icons/si";
import Title from "./Title";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STACK = [
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "React", icon: <SiReact /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "GSAP", icon: <SiGreensock /> },
  { name: "Vercel", icon: <SiVercel /> },
  { name: "GitHub", icon: <SiGithub /> },
];

export default function Stack() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pill", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "back.out(1.5)",
          stagger: 0.07,
          scrollTrigger: { trigger: ".pills", start: "top 90%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="sec stack-sec" ref={root} id="stack">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">stack</span>
          <Title text="dibuat dengan." />
          <p className="sec-lead">
            Halaman ini dibangun dengan teknologi di bawah. Animasinya pakai GSAP dan scroll halus pakai Lenis.
          </p>
        </div>
        <ul className="pills">
          {STACK.map((s) => (
            <li className="pill" key={s.name}>
              <span aria-hidden="true">{s.icon}</span>
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
