"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaWhatsapp } from "react-icons/fa6";
import { WA_CHAT } from "@/lib/links";

gsap.registerPlugin(useGSAP);

/** Tombol WhatsApp mengambang. Berdenyut pelan, dan menyingkir saat bagian kontak terlihat supaya tidak dobel. */
export default function FloatingWhatsApp() {
  const btn = useRef<HTMLAnchorElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("kontak");
    if (!target || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
      threshold: 0.05,
    });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = btn.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el, {
          y: 72,
          opacity: 0,
          scale: 0.7,
          duration: 0.9,
          delay: 1.4,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: btn }
  );

  return (
    <div className="wa-fab" data-hidden={hidden ? "true" : "false"} aria-hidden={hidden}>
      <a
        ref={btn}
        className="wa-fab-btn"
        href={WA_CHAT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="chat gw di whatsapp"
        tabIndex={hidden ? -1 : 0}
      >
        <span className="wa-fab-pulse" aria-hidden="true" />
        <FaWhatsapp aria-hidden="true" />
        <span className="wa-fab-tip" aria-hidden="true">
          chat gw
        </span>
      </a>
    </div>
  );
}
