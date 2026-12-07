"use client";
import { useEffect, useRef } from "react";
import { makeFigure2D } from "@/lib/figure2d";
import { gait } from "@/lib/gait";

const curve = (t: number, key: "hip" | "knee", y0: number, k: number) => {
  let d = "";
  for (let x = 0; x <= 300; x += 4) d += `${x ? "L" : "M"}${x} ${(y0 - gait(t - (300 - x) / 150)[key] * k).toFixed(1)}`;
  return d;
};

// "What the AI sees": a walking figure, live joint angles and scrolling curves. Illustrative only.
export function GaitHud() {
  const root = useRef<HTMLDivElement>(null);
  const fig = useRef<SVGGElement>(null);
  const hip = useRef<HTMLElement>(null), knee = useRef<HTMLElement>(null), assist = useRef<HTMLElement>(null);
  const cHip = useRef<SVGPathElement>(null), cKnee = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!fig.current || !root.current) return;
    const draw = makeFigure2D(fig.current, { hx: 60, hy: 46, L1: 34, L2: 34, L3: 11, T: 34, R: 7, J: 2.5, bob: 1.5 });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, frame = 0, visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(root.current);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || getComputedStyle(root.current!).display === "none") return;
      const t = reduce ? 0.3 : now / 1100;
      const r = draw(t, { hipAmp: 1, kneeAmp: 1, lean: 4 });
      if (frame++ % 3 === 0) {
        hip.current!.textContent = `${Math.round(r.hip)}°`;
        knee.current!.textContent = `${Math.round(r.knee)}°`;
        assist.current!.textContent = `${Math.round(30 + 8 * Math.sin(now / 900))}%`;
        cHip.current!.setAttribute("d", curve(t, "hip", 50, 0.9));
        cKnee.current!.setAttribute("d", curve(t, "knee", 64, 0.8));
      }
      if (reduce) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <div className="hud" ref={root} aria-hidden="true">
      <div className="hud-top"><span><i className="dot" />LIVE GAIT ANALYSIS</span><span>ILLUSTRATIVE</span></div>
      <div className="hud-body">
        <svg className="hud-fig" viewBox="0 0 120 160"><g ref={fig} /></svg>
        <div className="hud-read">
          <div><small>HIP</small><b ref={hip}>0°</b></div>
          <div><small>KNEE</small><b ref={knee}>0°</b></div>
          <div><small>ASSIST</small><b ref={assist}>35%</b></div>
          <div><small>CADENCE</small><b>84<em>spm</em></b></div>
        </div>
      </div>
      <svg className="hud-chart" viewBox="0 0 300 70" preserveAspectRatio="none"><path ref={cHip} className="c-hip" /><path ref={cKnee} className="c-knee" /></svg>
      <div className="hud-legend"><span className="k1">HIP ANGLE</span><span className="k2">KNEE ANGLE</span></div>
    </div>
  );
}
