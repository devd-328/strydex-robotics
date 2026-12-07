"use client";
import { motion } from "motion/react";
import { EASE, Reveal } from "../motion";

const QUOTE = "I watched my grandfather struggle to walk. I built the first prototype for him. Now we're building it for everyone who's been told they might not walk again.";

export function Founder() {
  return (
    <section className="sec" id="story">
      <div className="wrap founder">
        <Reveal className="portrait"><span>Photo of Muhammad Hadi<br />with an early prototype<em className="ph">Photo</em></span></Reveal>
        <div>
          <Reveal><span className="eyebrow">Our story</span></Reveal>
          {/* words light up one by one, like a voice speaking */}
          <motion.p className="quote" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }} aria-label={QUOTE}>
            {QUOTE.split(" ").map((w, i) => (
              <motion.span key={i} className="qw" aria-hidden="true"
                variants={{ hidden: { opacity: 0.15 }, show: { opacity: 1, transition: { duration: 0.4, ease: EASE } } }}>{w}</motion.span>
            ))}
          </motion.p>
          <Reveal delay={0.2}>
            <div className="who"><b>Muhammad Hadi</b><br /><span>Founder, STRYDEX Robotics</span></div>
            <div className="journey">
              <span className="chip">Final-year project at NUST</span>
              <span className="chip">Working prototype</span>
              <span className="chip"><i className="dot" />Clinical pilots</span>
            </div>
            <a href="#start" className="btn btn-ghost" style={{ marginTop: 36 }}>Read the full journey <span className="arr">→</span></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
