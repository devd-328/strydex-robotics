"use client";
import { motion } from "motion/react";
import { EASE, Reveal, Stagger, item } from "../motion";

const STEPS = [
  ["Assess & fit", "The therapist reviews the patient's condition, sizes the exoskeleton and sets a starting assistance level."],
  ["Walk with assistance", "The patient walks while the AI supports each step, reducing help as strength and control return."],
  ["Track & progress", "Session data shows what improved, so the next session builds on the last one."],
];

export function HowItWorks() {
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><span className="eyebrow">How it works</span><h2>From first fitting<br />to first steps</h2></div>
          <p>Every session is led by a physiotherapist. STRYDER-R adds the strength and repetition that recovery needs.</p>
        </Reveal>
        <Stagger className="timeline" gap={0.25}>
          <motion.div className="bar" variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, ease: EASE } } }} />
          {STEPS.map(([h, p], i) => (
            <motion.div key={h} className="tl" variants={item}>
              <div className="n">0{i + 1}</div><h3>{h}</h3><p>{p}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
