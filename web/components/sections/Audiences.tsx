"use client";
import { motion } from "motion/react";
import { CONTACT } from "@/lib/content";
import { Reveal, Stagger, item } from "../motion";

// Book-a-trial / investor pages aren't built yet, so these open email for now.
const TILES = [
  { main: true, who: "Patients & families", h: "Book a free trial session", p: "Try STRYDER-R with a physiotherapist at our clinic, your hospital, or online first.", go: "Book a trial", href: `mailto:${CONTACT.email}?subject=Free%20trial%20session` },
  { main: false, who: "Clinics & hospitals", h: "Partner with STRYDEX", p: "We install, train your staff and support you. Patients pay per enhanced session.", go: "See partnership plans", href: "#clinics" },
  { main: false, who: "Investors", h: "Back the next step", p: "We're raising to complete clinical trials and scale manufacturing.", go: "Request the investor deck", href: `mailto:${CONTACT.email}?subject=Investor%20deck` },
];

export function Audiences() {
  return (
    <section className="sec" id="start" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <div><span className="eyebrow">Get started</span><h2>Where would you<br />like to begin?</h2></div>
          <p>Choose the path that fits you. We reply within 24 hours.</p>
        </Reveal>
        <Stagger className="split" gap={0.12}>
          {TILES.map((t) => (
            <motion.a key={t.who} href={t.href} className={`aud${t.main ? " main" : ""}`} variants={item} whileHover={{ y: -6 }}>
              <small>{t.who}</small><h3>{t.h}</h3><p>{t.p}</p>
              <div className="go">{t.go}<span>→</span></div>
            </motion.a>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
