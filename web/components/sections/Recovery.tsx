"use client";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { recoveryParams } from "@/lib/gait";
import { EASE } from "../motion";

// three.js only loads in the browser, and only for this section.
const ExoScene = dynamic(() => import("../three/ExoScene"), { ssr: false });

const STAGES = [
  ["Supported standing", "Full robotic assistance. The patient learns to shift weight and trust each step."],
  ["First assisted steps", "The AI drives hip and knee motion while the patient's own effort starts to register."],
  ["Rhythm returns", "Steps become longer and more even. The exoskeleton begins handing control back."],
  ["Assistance fades", "The patient does most of the work. STRYDER-R only steps in when it's needed."],
];

export function Recovery() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const week = useRef<HTMLSpanElement>(null), assist = useRef<HTMLElement>(null), sym = useRef<HTMLElement>(null),
    cad = useRef<HTMLElement>(null), tag = useRef<HTMLSpanElement>(null);
  const [stage, setStage] = useState(0);
  const [fine, setFine] = useState(false);
  const reduce = !!useReducedMotion();
  const inView = useInView(ref, { margin: "200px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => setFine(matchMedia("(pointer: fine)").matches), []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    progress.current = p;
    const r = recoveryParams(p);
    week.current!.textContent = `WEEK 0${r.week}`;
    assist.current!.textContent = `${r.assist}%`;
    sym.current!.textContent = `${r.symmetry}%`;
    cad.current!.textContent = String(r.cadence);
    tag.current!.textContent = `ASSIST ${r.assist}%`;
    setStage(Math.min(3, Math.floor(p * 4)));
  });

  return (
    <section className="recovery" id="recovery" ref={ref}>
      <div className="rec-sticky">
        <div className="wrap rec-grid">
          <div className="rec-copy">
            <span className="eyebrow">Recovery in motion</span>
            <h2>Assistance fades<br />as strength returns</h2>
            <p className="rec-intro">Keep scrolling to watch eight weeks of therapy. As the patient gets stronger, STRYDER-R steadily hands control back.</p>
            <div className="rec-week">
              <span ref={week}>WEEK 01</span>
              <div className="rec-progress"><motion.i style={{ scaleX: scrollYProgress }} /></div>
              <span>WEEK 08</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={stage} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
                <h3>{STAGES[stage][0]}</h3>
                <p className="rec-text">{STAGES[stage][1]}</p>
              </motion.div>
            </AnimatePresence>
            <div className="rec-stats">
              <div><b ref={assist}>85%</b>Assistance</div>
              <div><b ref={sym}>58%</b>Symmetry</div>
              <div><b ref={cad}>48</b>Steps / min</div>
            </div>
            <p className="disclaimer">Illustrative 3D animation based on typical gait patterns, not patient data.</p>
          </div>
          <div className="rec-stage">
            <ExoScene progress={progress} reduce={reduce} active={inView} finePointer={fine} />
            <span className="rec-tag" ref={tag}>ASSIST 85%</span>
            {fine && <span className="rec-hint">DRAG TO ROTATE</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
