"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaArrowRight, FaArrowUp, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import Title from "./Title";
import { CARDS, NAV, WA_CHAT } from "@/lib/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".contact .fade", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ".contact", start: "top 78%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <footer className="foot" ref={root}>
      <section className="contact" id="kontak" aria-label="kontak">
        <div className="wrap contact-grid">
          <div className="contact-main">
            <span className="kicker fade">kontak</span>
            <Title text="ayo ngobrol." className="contact-title" />
            <p className="fade">Ada pertanyaan atau mau kerja bareng? Chat langsung lewat WhatsApp, gw balas secepatnya.</p>
            <div className="contact-actions fade">
              <a className="wa-cta" href={WA_CHAT} target="_blank" rel="noopener noreferrer">
                <span className="wa-cta-ico" aria-hidden="true">
                  <FaWhatsapp />
                </span>
                <span className="wa-cta-txt">
                  <b>buka whatsapp</b>
                  <small>chat langsung</small>
                </span>
                <span className="wa-cta-go" aria-hidden="true">
                  <FaArrowRight />
                </span>
              </a>
            </div>
          </div>

          <ul className="contact-list fade" aria-label="kontak">
            {CARDS.map((c) => (
              <li key={c.no}>
                <a href={c.href} target="_blank" rel="noopener noreferrer">
                  <span className="cl-ico" aria-hidden="true">
                    {c.icon === "whatsapp" ? <FaWhatsapp /> : c.icon === "instagram" ? <FaInstagram /> : <FaTiktok />}
                  </span>
                  <span className="cl-txt">
                    <small>{c.title}</small>
                    <b>{c.sub}</b>
                  </span>
                  <FaArrowRight className="cl-go" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="foot-bottom">
        <div className="wrap">
          <div className="foot-cols">
            <div className="foot-brand">
              <a className="brand" href="#top" aria-label="eqsvsall, ke atas">
                <i aria-hidden="true">v</i>
                <span>eqsvsall</span>
              </a>
              <p>Semua link gw, satu tempat.</p>
            </div>
            <nav className="foot-col" aria-label="navigasi footer">
              <h3>halaman</h3>
              {NAV.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="foot-col">
              <h3>sosial</h3>
              {CARDS.map((c) => (
                <a key={c.no} href={c.href} target="_blank" rel="noopener noreferrer">
                  {c.title}
                </a>
              ))}
            </div>
          </div>
          <div className="foot-line">
            <small>© 2026 eqsvsall. Dibuat dengan Next.js, GSAP, dan Lenis.</small>
            <a className="to-top" href="#top">
              ke atas
              <FaArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
