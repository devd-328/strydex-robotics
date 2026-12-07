import Image from "next/image";
import { IMG } from "@/lib/content";
import { Magnetic } from "../motion";
import { GaitHud } from "./GaitHud";

// Server-rendered; the headline animates with CSS so it shows at first paint, before any JS loads.
export function Hero() {
  const d = (s: number) => ({ animationDelay: `${s}s` });
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <Image src={IMG.hero} alt="A patient walking in the STRYDER-R exoskeleton beside a physiotherapist" fill priority sizes="100vw" />
      </div>
      <div className="fade" />
      <div className="wrap">
        <div className="hero-copy">
          <span className="chip fade-up" style={d(0.05)}><i className="dot" />Now booking free trials · Pakistan &amp; UK</span>
          <h1>
            <span className="line"><span className="w" style={d(0.15)}>Where</span></span>
            <span className="line"><span className="w" style={d(0.35)}>Possible</span> <span className="w" style={d(0.55)}><em>Begins</em></span></span>
          </h1>
          <p className="lead fade-up" style={d(0.7)}>
            STRYDER-R is an AI-powered exoskeleton that learns each patient&apos;s gait and helps them walk again, safely and in less time.
          </p>
          <div className="ctas fade-up" style={d(0.85)}>
            <Magnetic><a href="/trial" className="btn btn-primary">Book a free trial <span className="arr">→</span></a></Magnetic>
            <a href="#product" className="btn btn-ghost">See how it works</a>
          </div>
          <div className="hero-meta fade-up" style={d(1)}>
            <div><b>Lower-limb</b>Hip + knee assist</div>
            <div><b>AI gait engine</b>Adapts every step</div>
            <div><b>Clinic-ready</b>Therapist-guided</div>
          </div>
        </div>
      </div>
      <div className="scroll-cue">SCROLL<i /></div>
      <div className="scan" aria-hidden="true" />
      <GaitHud />
    </section>
  );
}
