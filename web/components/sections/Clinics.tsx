"use client";
import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Reveal } from "../motion";

// Session price range and 10–15 patients/month come from the live /subscriptions page.
// Sessions per patient (8) and the 4-month ramp-up are assumptions (brain Q8, Q9).
const RAMP = [0.35, 0.6, 0.8, 0.9, 1, 1, 1, 1, 1, 1, 1, 1];
const MAX = 40 * 16 * 3500;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

type SliderProps = { id: string; label: React.ReactNode; min: number; max: number; step: number; value: number; set: (v: number) => void; show: string };
function Slider({ id, label, min, max, step, value, set, show }: SliderProps) {
  return (
    <div className="ctrl">
      <label htmlFor={id}>{label}<output htmlFor={id}>{show}</output></label>
      <input type="range" id={id} min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))}
        style={{ "--v": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} />
    </div>
  );
}

// Revenue estimator panel, shared by the homepage section and the /clinics page.
export function RevenueEstimator({ delay = 0.15 }: { delay?: number }) {
  const [pat, setPat] = useState(12), [ses, setSes] = useState(8), [price, setPrice] = useState(2750);
  const sessions = pat * ses, month = sessions * price, year = RAMP.reduce((a, r) => a + r * month, 0);
  const out = useRef<HTMLElement>(null), shown = useRef(month);
  const reduce = useReducedMotion();

  // the monthly figure rolls to its new value instead of jumping
  useEffect(() => {
    const ctl = animate(shown.current, month, {
      duration: reduce ? 0 : 0.6, ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => { shown.current = v; if (out.current) out.current.textContent = fmt(v); },
    });
    return () => ctl.stop();
  }, [month, reduce]);

  return (
    <Reveal className="calc" delay={delay}>
      <div className="calc-head"><span>Revenue estimator</span><span className="mono">PKR</span></div>
      <Slider id="pat" label="Patients per month" min={5} max={40} step={1} value={pat} set={setPat} show={String(pat)} />
      <Slider id="ses" label={<>Sessions per patient each month <em className="ph">Confirm</em></>} min={4} max={16} step={1} value={ses} set={setSes} show={String(ses)} />
      <Slider id="pri" label="Price per enhanced session" min={2000} max={3500} step={250} value={price} set={setPrice} show={`PKR ${fmt(price)}`} />
      <div className="result" aria-live="polite">
        <small>Added revenue per month</small>
        <div className="big"><span>PKR</span><b ref={out} style={{ fontWeight: 500 }}>{fmt(month)}</b></div>
        <div className="sub"><div><b>{sessions}</b> sessions / month</div><div><b>{fmt(year)}</b> PKR in year one</div></div>
      </div>
      <div className="bars" aria-hidden="true">
        {RAMP.map((r, i) => <i key={i} style={{ height: `${Math.max(2, Math.sqrt((month * r) / MAX) * 100)}%` }} />)}
      </div>
      <div className="bars-l" aria-hidden="true"><span>M1</span><span>Ramp-up</span><span>M12</span></div>
      <p className="calc-note">Illustrative gross estimate before partnership fees. Year one assumes a 4-month ramp-up. Session price range comes from STRYDEX partnership plans. <em className="ph">Fee model</em></p>
    </Reveal>
  );
}

export function Clinics() {
  return (
    <section className="sec" id="clinics">
      <div className="wrap clinic-grid">
        <Reveal className="clinic-copy">
          <span className="eyebrow">For clinics &amp; hospitals</span>
          <h2>What could STRYDER-R add to your clinic?</h2>
          <p>We install the exoskeleton, train your physiotherapists and support you. Patients pay a small fee on top of regular therapy for each enhanced session.</p>
          <ul className="ticks">
            <li>Installed at your clinic or hospital</li>
            <li>Hands-on training for your therapy team</li>
            <li>A new service your patients can&apos;t get elsewhere</li>
          </ul>
          <Link href="/clinics" className="btn btn-primary">See partnership plans <span className="arr">→</span></Link>
        </Reveal>
        <RevenueEstimator />
      </div>
    </section>
  );
}
