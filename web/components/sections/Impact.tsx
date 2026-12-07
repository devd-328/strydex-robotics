"use client";
import { motion } from "motion/react";
import { EASE, Reveal, Stagger, item } from "../motion";

const C = 2 * Math.PI * 42;
// Values are the live site's numbers, still unsourced (brain Q4): every one carries a "Cite" placeholder.
const STATS = [
  { pct: 50, v: "+50%", l: "Walking assistance", src: "Source: pilot study, n=—" },
  { pct: 83, v: "−83%", l: "Cost vs. imported systems", src: "Source: list-price comparison" },
  { pct: 66, v: "3×", l: "More steps per session", src: "Source: internal session data" },
];

export function Impact() {
  return (
    <section className="sec impact">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><span className="eyebrow">Impact</span><h2>Measured results,<br />clearly sourced</h2></div>
          <p>Every number on this site links to where it came from. No source, no claim.</p>
        </Reveal>
        <Stagger className="stats" gap={0.15}>
          {STATS.map((s) => (
            <motion.div key={s.l} className="stat" variants={item}>
              <svg className="gauge" viewBox="0 0 96 96" aria-hidden="true">
                <circle className="bg" cx="48" cy="48" r="42" />
                <motion.circle className="fg" cx="48" cy="48" r="42" strokeDasharray={C}
                  variants={{ hidden: { strokeDashoffset: C }, show: { strokeDashoffset: C * (1 - s.pct / 100), transition: { duration: 1.8, ease: EASE, delay: 0.2 } } }} />
              </svg>
              <div>
                <div className="v">{s.v}</div>
                <div className="l">{s.l}</div>
                <div className="src">{s.src} <em className="ph">Cite</em></div>
              </div>
            </motion.div>
          ))}
        </Stagger>
        <p className="disclaimer">STRYDER-R is a rehabilitation aid used under clinical supervision. Results vary by patient.</p>
      </div>
    </section>
  );
}
