"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaArrowDown, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import Title from "./Title";
import { WA_CHAT } from "@/lib/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero .chip", { y: 16, opacity: 0, duration: 0.7, delay: 0.2, ease: "power3.out" });
        gsap.from(".hero .lead, .hero .hero-actions", {
          y: 28,
          opacity: 0,
          duration: 0.9,
          delay: 0.8,
          ease: "power3.out",
          stagger: 0.12,
        });
        gsap.from(".cluster .t", {
          scale: 0.55,
          opacity: 0,
          duration: 0.95,
          delay: 0.35,
          ease: "back.out(1.6)",
          stagger: 0.12,
        });
        gsap.from(".cluster .disc, .cluster .spark", { scale: 0, opacity: 0, duration: 0.9, delay: 0.25, ease: "back.out(1.4)", stagger: 0.1 });

        // parallax: tiap tile bergerak dengan kecepatan beda saat di-scroll
        gsap.utils.toArray<HTMLElement>(".cluster .t").forEach((el) => {
          const speed = Number(el.dataset.speed ?? 0.2);
          gsap.to(el, {
            yPercent: -80 * speed,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
        });
        gsap.to(".cluster .spark", {
          rotate: 180,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-copy", {
          yPercent: 8,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="chip">
            <span className="dot" aria-hidden="true" /> online dan siap dihubungi
          </span>
          <Title as="h1" mode="load" text="semua link gw, satu tempat." />
          <p className="lead">
            whatsApp, instagram, dan tikTok gw ada di satu halaman, pilih salah satu and langsung terhubung.
          </p>
          <div className="hero-actions">
            <a className="btn btn-lg green" href={WA_CHAT} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" />
              chat di whatsapp
            </a>
            <a className="btn btn-lg ghost" href="#links">
              lihat semua link
              <FaArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="cluster" aria-hidden="true">
          <div className="disc" />
          <svg className="spark" viewBox="0 0 100 100">
            <path d="M50 0 C54 30 70 46 100 50 C70 54 54 70 50 100 C46 70 30 54 0 50 C30 46 46 30 50 0Z" fill="#111" />
          </svg>
          <div className="t t-wa" data-speed="0.5">
            <span className="t-in" style={{ background: "#B5F2D0" }}>
              <FaWhatsapp />
            </span>
          </div>
          <div className="t t-ig" data-speed="0.9">
            <span className="t-in" style={{ background: "#FFC8A2" }}>
              <FaInstagram />
            </span>
          </div>
          <div className="t t-tt" data-speed="0.3">
            <span className="t-in" style={{ background: "#C8B6FF" }}>
              <FaTiktok />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
