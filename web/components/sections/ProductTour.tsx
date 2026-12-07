"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { IMG } from "@/lib/content";
import { Reveal } from "../motion";

const HOTSPOTS = [
  { label: "AI_CORE", left: "50%", top: "10%" },
  { label: "HIP_ACTUATOR", left: "30%", top: "28%" },
  { label: "KNEE_ACTUATOR", left: "33%", top: "58%" },
  { label: "FOOT_SENSORS", left: "62%", top: "90%" },
];

const STEPS = [
  { tag: "INTELLIGENCE", title: "An AI gait engine that learns the patient", body: "Onboard sensors read the patient's intent and movement many times a second, and the model adjusts assistance so it supports the step without taking it over.", spec: ["Sensor rate", "Latency"] },
  { tag: "POWER", title: "Hip actuators for a natural stride", body: "Motorised hip joints drive forward swing and weight shifting, rebuilding the rhythm of walking through repeated, correct movement.", spec: ["Peak torque", "Range"] },
  { tag: "STABILITY", title: "Knee control that keeps every step safe", body: "Controlled flexion and extension stabilise the joint during stance, so patients can bear weight earlier and with more confidence.", spec: ["Assist levels", "Weight"] },
  { tag: "INSIGHT", title: "Progress the therapist can see", body: "Each session records steps, symmetry and assistance level, so therapists can track recovery and tune the next session.", spec: ["Metrics tracked", "Battery"] },
];

export function ProductTour() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec tour" id="product">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">Meet the system</span>
            <div className="tour-title"><h2>STRYDER-R</h2><span>Medical Rehabilitation System</span></div>
          </div>
          <p>Precision engineering meets artificial intelligence. Scroll to explore what&apos;s working with every step.</p>
        </Reveal>
        <div className="tour-grid">
          <div className="stage">
            <div className="ring" />
            <motion.div className="exo" initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}>
              <Image src={IMG.exo} alt="The STRYDER-R lower-limb exoskeleton" fill sizes="(max-width: 900px) 60vw, 40vw" />
              {HOTSPOTS.map((h, i) => (
                <i key={h.label} className={`hs${active === i ? " on" : ""}`} style={{ left: h.left, top: h.top }}>
                  <span className="hs-label">{h.label}</span>
                </i>
              ))}
            </motion.div>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <article key={s.tag} ref={(el) => { refs.current[i] = el; }} data-step={i} className={`step${active === i ? " on" : ""}`}>
                <div className="num">0{i + 1} / 04: {s.tag}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="spec">
                  <div><b>—</b>{s.spec[0]} <em className="ph">Spec</em></div>
                  <div><b>—</b>{s.spec[1]}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
