"use client";
import { motion } from "motion/react";
import { Reveal, Stagger, item } from "../motion";

const ICON = {
  sci: <path d="M20 4v32M14 8h12M13 15h14M14 22h12M15 29h10" />,
  stroke: <path d="M6 20h7l3-8 6 16 3-8h9" />,
  brain: <path d="M20 6c-7 0-12 5-12 11 0 4 2 6 4 8v7h16v-7c2-2 4-4 4-8 0-6-5-11-12-11zM20 6v26M14 14c2 1 4 1 6 0M20 20c2 1 4 1 6 0" />,
  ms: <><circle cx="20" cy="20" r="13" /><path d="M20 7v26M7 20h26M11 11l18 18" /></>,
  ortho: <path d="M16 4v12l-4 8v12M24 4v12l4 8v12M12 24h16" />,
};

const CONDITIONS = [
  { icon: ICON.sci, name: "Spinal Cord Injury", body: "Weight-supported walking that activates spinal reflex pathways through repetition." },
  { icon: ICON.stroke, name: "Stroke", body: "Help with step initiation on the weaker side, plus balance and weight-shift training." },
  { icon: ICON.brain, name: "Brain Injury", body: "Retraining the nervous system to perform walking motions with guided practice." },
  { icon: ICON.ms, name: "Multiple Sclerosis", body: "Assisted motion that strengthens weak muscles and helps prevent atrophy between relapses." },
  { icon: ICON.ortho, name: "Orthopedic & Sports Medicine", body: "Joint stabilisation and controlled movement for safer weight-bearing after injury or surgery." },
];

const glow = (e: React.PointerEvent<HTMLAnchorElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export function Conditions() {
  return (
    <section className="sec" id="conditions" style={{ paddingTop: 120 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <div><span className="eyebrow">Who it helps</span><h2>Solutions by<br />medical condition</h2></div>
          <p>Each condition will get its own page: how the exoskeleton helps, what a typical programme looks like, and who to talk to.</p>
        </Reveal>
        <Stagger className="conds">
          {CONDITIONS.map((c) => (
            <motion.a key={c.name} href="/trial" className="card" variants={item} whileHover={{ y: -4 }} onPointerMove={glow}>
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{c.icon}</svg>
              <h3>{c.name}</h3>
              <p>{c.body}</p>
              <span className="more">Learn more <span>→</span></span>
            </motion.a>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
