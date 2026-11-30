"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaWhatsapp } from "react-icons/fa6";
import { PHONE_DISPLAY, WA_CHAT } from "@/lib/links";

gsap.registerPlugin(useGSAP);

/** Tombol WhatsApp di pojok bawah, berisi logo dan nomor. */
export default function FloatingWhatsApp() {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { y: 90, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, delay: 1.6, ease: "back.out(1.8)" }
        );

        const enter = contextSafe!(() => {
          gsap.to(el, { x: -3, y: -3, boxShadow: "8px 8px 0px #111", duration: 0.2 });
          gsap.fromTo(".wa-float .logo", { rotate: -12 }, { rotate: 0, duration: 0.7, ease: "elastic.out(1, 0.35)" });
        });
        const leave = contextSafe!(() => {
          gsap.to(el, { x: 0, y: 0, boxShadow: "5px 5px 0px #111", duration: 0.3 });
        });
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointerenter", enter);
          el.removeEventListener("pointerleave", leave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { opacity: 1 });
      });
    },
    { scope: ref }
  );

  return (
    <a ref={ref} className="wa-float" href={WA_CHAT} target="_blank" rel="noopener noreferrer" aria-label={`Chat WhatsApp ${PHONE_DISPLAY}`}>
      <span className="logo">
        <FaWhatsapp />
      </span>
      <span className="lbl">
        <small>Chat WhatsApp</small>
        <span>{PHONE_DISPLAY}</span>
      </span>
    </a>
  );
}
