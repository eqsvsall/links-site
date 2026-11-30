"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import Title from "./Title";
import { CARDS, type IconKey } from "@/lib/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS: Record<IconKey, React.ReactNode> = {
  whatsapp: <FaWhatsapp />,
  tiktok: <FaTiktok />,
  instagram: <FaInstagram />,
};

const SHADOW = "6px 6px 0px #111";
const SHADOW_HOVER = "11px 11px 0px #111";
const SHADOW_PRESS = "2px 2px 0px #111";

export default function Cards() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".card");

        // animasi masuk: naik, sedikit miring, berurutan
        gsap.set(cards, { opacity: 0, y: 90, rotate: (i: number) => (i % 2 === 0 ? -3 : 3) });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotate: 0,
              duration: 1,
              ease: "back.out(1.5)",
              stagger: 0.14,
              overwrite: true,
            }),
        });

        // hover: kartu terangkat, ikon goyang, panah berputar
        const cleanups: Array<() => void> = [];
        cards.forEach((card) => {
          const tile = card.querySelector<HTMLElement>(".tile");
          const go = card.querySelector<HTMLElement>(".go");
          const arrow = card.querySelector<HTMLElement>(".go span");

          const enter = contextSafe!(() => {
            gsap.to(card, { x: -4, y: -4, boxShadow: SHADOW_HOVER, duration: 0.25, ease: "power3.out" });
            gsap.to(tile, { rotate: -8, scale: 1.1, duration: 0.45, ease: "back.out(3)" });
            gsap.to(go, { backgroundColor: "#111", color: "#fff", duration: 0.25 });
            gsap.to(arrow, { rotate: 45, duration: 0.35, ease: "back.out(2.5)" });
          });
          const leave = contextSafe!(() => {
            gsap.to(card, { x: 0, y: 0, boxShadow: SHADOW, duration: 0.4, ease: "power3.out" });
            gsap.to(tile, { rotate: 0, scale: 1, duration: 0.45, ease: "elastic.out(1, 0.5)" });
            gsap.to(go, { backgroundColor: "rgba(0,0,0,0)", color: "#111", duration: 0.25 });
            gsap.to(arrow, { rotate: 0, duration: 0.35, ease: "power3.out" });
          });
          const down = contextSafe!(() => {
            gsap.to(card, { x: 3, y: 3, boxShadow: SHADOW_PRESS, duration: 0.12 });
          });
          const up = contextSafe!(() => {
            gsap.to(card, { x: -4, y: -4, boxShadow: SHADOW_HOVER, duration: 0.2 });
          });

          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointerleave", leave);
          card.addEventListener("pointerdown", down);
          card.addEventListener("pointerup", up);
          cleanups.push(() => {
            card.removeEventListener("pointerenter", enter);
            card.removeEventListener("pointerleave", leave);
            card.removeEventListener("pointerdown", down);
            card.removeEventListener("pointerup", up);
          });
        });

        // kotak ikon melayang pelan
        gsap.to(".tile", {
          y: -5,
          duration: 1.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: { each: 0.25, from: "start" },
        });

        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: root }
  );

  return (
    <section className="cards-sec" ref={root} id="links">
      <div className="wrap">
        <div className="cards-head">
          <span className="chip">03 jalur</span>
          <Title text="Pilih *jalurnya.*" />
        </div>

        <div className="card-list">
          {CARDS.map((c) => (
            <a key={c.no} className="card" href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.title} — ${c.sub}`}>
              <span className="no">{c.no}</span>
              <span className="tile" style={{ background: c.tile }}>
                {ICONS[c.icon]}
              </span>
              <span className="txt">
                <b>{c.title}</b>
                <span>{c.sub}</span>
              </span>
              <span className="go">
                <span style={{ display: "inline-block" }}>↗</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
