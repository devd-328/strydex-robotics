import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/motion";
import { EnquiryForm, FlowBar } from "@/components/pages/ClinicParts";
import { RevenueEstimator } from "@/components/sections/Clinics";
import { IMG } from "@/lib/content";

export const metadata: Metadata = {
  title: "For Clinics · STRYDEX",
  description: "Add robotic gait therapy to your clinic. STRYDEX installs STRYDER-R, trains your team and supports you; patients pay per enhanced session.",
};

const FLOW = [
  { h: "Partner with us", p: "We agree the plan and install STRYDER-R at your clinic or hospital.", note: true },
  { h: "Train your staff", p: "Hands-on training so your physiotherapists can run sessions with confidence." },
  { h: "Treat patients", p: "Offer enhanced, robot-assisted sessions alongside your usual therapy." },
  { h: "Grow together", p: "Ongoing support as your patient numbers grow." },
];

const CONDITIONS = ["Spinal cord injury", "Stroke", "Brain injury", "Multiple sclerosis", "Orthopedic & sports"];

const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: "Who pays for the sessions?", a: <>Patients pay PKR 2,000–3,500 for each enhanced session, on top of their regular physiotherapy fee. How that revenue is split with STRYDEX depends on your plan. <em className="ph">Fee model · Q19</em></> },
  { q: "Do my physiotherapists need special training?", a: <>Yes, and we provide it. We train your team hands-on when STRYDER-R is installed. <em className="ph">Training length · Q19</em></> },
  { q: "Which patients is it suitable for?", a: <>STRYDER-R is designed for lower-limb rehabilitation, including spinal cord injury, stroke, brain injury, multiple sclerosis and orthopedic or sports injuries. Your physiotherapist decides whether it suits each patient. <em className="ph">Clinical criteria</em></> },
  { q: "Is STRYDER-R certified for clinical use?", a: <em className="ph" style={{ marginLeft: 0 }}>Certification status · Q20</em> },
  { q: "How much space do we need?", a: <em className="ph" style={{ marginLeft: 0 }}>Space requirements · Q19</em> },
  { q: "Which countries do you work in?", a: <>STRYDEX is based in Pakistan and the United Kingdom. <em className="ph">Service areas · Q21</em></> },
];

export default function ClinicsPage() {
  return (
    <>
      <Header page={{ id: "clinics", name: "For clinics" }} />
      <main id="main">
        <section className="page-hero">
          <div className="wrap c-hero">
            <Reveal>
              <div className="crumbs"><Link href="/">Home</Link> / For clinics</div>
              <h1>Add robotic gait therapy <em>to your clinic</em></h1>
              <p className="lead">STRYDER-R gives your physiotherapists an AI-powered exoskeleton and your patients a service they can&apos;t get elsewhere. We install it, train your team and support you.</p>
              <div className="ctas">
                <a href="#enquire" className="btn btn-primary">Request a partnership call <span className="arr">→</span></a>
                <a href="#estimate" className="btn btn-ghost">Estimate your revenue</a>
              </div>
            </Reveal>
            <Reveal className="c-stage" delay={0.15}>
              <div className="ring" aria-hidden="true" />
              <div className="c-exo"><Image src={IMG.exo} alt="The STRYDER-R exoskeleton" fill priority sizes="(max-width: 900px) 60vw, 34vw" /></div>
              <div className="tagcard t1"><b>PKR 2,000–3,500</b>per enhanced session</div>
              <div className="tagcard t2"><b>10–15</b>patients a month, typical clinic</div>
            </Reveal>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <Reveal className="sec-head">
              <div><span className="eyebrow">How the partnership works</span><h2>Four steps from<br />first call to first patient</h2></div>
              <p>No large up-front purchase to plan around. Patients pay per enhanced session, on top of their regular physiotherapy fee. <em className="ph">Fee model · Q19</em></p>
            </Reveal>
            <Reveal className="flow">
              <FlowBar />
              {FLOW.map((f, i) => (
                <div className="fs" key={f.h}>
                  <div className="n">0{i + 1}</div><h3>{f.h}</h3><p>{f.p}</p>
                  {f.note && <small>Timeline <em className="ph">Q19</em></small>}
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap give">
            <Reveal className="panel">
              <span className="side">What STRYDEX provides</span>
              <h3>We bring the system</h3>
              <ul className="ticks">
                <li>The STRYDER-R exoskeleton, installed on site</li>
                <li>Training for your therapy team</li>
                <li>Ongoing support</li>
                <li><span>Maintenance and software updates <em className="ph">Confirm</em></span></li>
              </ul>
            </Reveal>
            <Reveal className="panel you" delay={0.1}>
              <span className="side">What your clinic provides</span>
              <h3>You bring the patients</h3>
              <ul className="ticks">
                <li>Physiotherapists to run the sessions</li>
                <li>Patients who need lower-limb rehabilitation</li>
                <li><span>Floor space for walking sessions <em className="ph">Size · Q19</em></span></li>
                <li><span>Anything else required <em className="ph">Q19</em></span></li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="sec" id="estimate" style={{ paddingTop: 0 }}>
          <div className="wrap clinic-grid">
            <Reveal className="clinic-copy">
              <span className="eyebrow">Revenue estimator</span>
              <h2>What could STRYDER-R add to your clinic?</h2>
              <p>Move the sliders to match your clinic. A typical partner sees 10–15 patients a month on STRYDER-R.</p>
              <p style={{ marginTop: 28, color: "var(--body)" }}>Patients you could treat:</p>
              <div className="cond-tags">{CONDITIONS.map((c) => <span key={c}>{c}</span>)}</div>
            </Reveal>
            <RevenueEstimator />
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap faq-grid">
            <Reveal><span className="eyebrow">Questions</span><h2>What clinics ask us</h2></Reveal>
            <Reveal className="faq" delay={0.1}>
              {FAQ.map((f) => (
                <details key={f.q}><summary>{f.q}<i aria-hidden="true" /></summary><p className="a">{f.a}</p></details>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="sec" id="enquire" style={{ background: "var(--deep)", borderTop: "1px solid var(--line)" }}>
          <div className="wrap enq">
            <Reveal>
              <span className="eyebrow">Partner with STRYDEX</span>
              <h2>Let&apos;s talk about your clinic</h2>
              <p className="lead">Tell us a little about your clinic and we&apos;ll reply within 24 hours to arrange a call.</p>
              <ul className="ticks">
                <li>A call with the STRYDEX team</li>
                <li>An estimate based on your patient numbers</li>
                <li><span>A demo of STRYDER-R <em className="ph">Confirm</em></span></li>
              </ul>
            </Reveal>
            <Reveal className="panel" delay={0.1}><EnquiryForm /></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
