"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaArrowRight, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import Title from "./Title";
import { CARDS, type IconKey } from "@/lib/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS: Record<IconKey, React.ReactNode> = {
  whatsapp: <FaWhatsapp />,
  tiktok: <FaTiktok />,
  instagram: <FaInstagram />,
};

const SHADOW = "6px 6px 0px #111";
const SHADOW_HOVER = "10px 10px 0px #111";

export default function Cards() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".card");

        // animasi masuk: naik dan sedikit miring, berurutan
        gsap.set(cards, { opacity: 0, y: 72, rotate: (i: number) => (i % 2 === 0 ? -2.5 : 2.5) });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotate: 0,
              duration: 0.95,
              ease: "back.out(1.4)",
              stagger: 0.12,
              overwrite: true,
            }),
        });

        // hover: kartu terangkat, ikon sedikit miring
        const cleanups: Array<() => void> = [];
        cards.forEach((card) => {
          const tile = card.querySelector<HTMLElement>(".tile");
          const enter = contextSafe!(() => {
            gsap.to(card, { x: -4, y: -4, boxShadow: SHADOW_HOVER, duration: 0.25, ease: "power3.out" });
            gsap.to(tile, { rotate: -8, scale: 1.08, duration: 0.45, ease: "back.out(3)" });
          });
          const leave = contextSafe!(() => {
            gsap.to(card, { x: 0, y: 0, boxShadow: SHADOW, duration: 0.4, ease: "power3.out" });
            gsap.to(tile, { rotate: 0, scale: 1, duration: 0.45, ease: "power3.out" });
          });
          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointerleave", leave);
          card.addEventListener("focus", enter);
          card.addEventListener("blur", leave);
          cleanups.push(() => {
            card.removeEventListener("pointerenter", enter);
            card.removeEventListener("pointerleave", leave);
            card.removeEventListener("focus", enter);
            card.removeEventListener("blur", leave);
          });
        });

        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: root }
  );

  return (
    <section className="sec cards-sec" ref={root} id="links">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">link</span>
          <Title text="temuin gw di sini." />
        </div>
        <div className="card-grid">
          {CARDS.map((c) => (
            <a
              key={c.no}
              className="card"
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.title}, ${c.sub}`}
            >
              <span className="card-top">
                <span className="no">{c.no}</span>
                <span className="go" aria-hidden="true">
                  <FaArrowRight />
                </span>
              </span>
              <span className="tile" style={{ background: c.tile }} aria-hidden="true">
                {ICONS[c.icon]}
              </span>
              <span className="txt">
                <b>{c.title}</b>
                <span className="sub">{c.sub}</span>
                <span className="act">{c.action}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
