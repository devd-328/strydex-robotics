import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/motion";
import { TrialForm } from "@/components/pages/TrialForm";
import { CONTACT } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a Free Trial · STRYDEX",
  description: "Book a free STRYDER-R exoskeleton trial session with a physiotherapist. Three short steps, and we call you within 24 hours.",
};

const NEXT = [
  ["We call you", "Within 24 hours, to confirm a time and answer your questions."],
  ["Assess & fit", "A physiotherapist checks your needs and fits the exoskeleton."],
  ["Walk with assistance", "STRYDER-R supports each step while you walk."],
  ["Talk about next steps", "You decide, with no obligation, whether to continue."],
];

export default function TrialPage() {
  return (
    <>
      <Header page={{ id: "trial", name: "Book a free trial" }} />
      <main id="main" className="page-hero" style={{ paddingBottom: 0 }}>
        <div className="wrap trial-grid">
          <Reveal className="trial-aside">
            <div className="crumbs"><Link href="/">Home</Link> / Book a trial</div>
            <h1>Take your first steps <em>with STRYDER-R</em></h1>
            <p className="lead">A free trial session with a physiotherapist. Three short steps, about 2 minutes. We&apos;ll call you within 24 hours to confirm.</p>
            <ol className="next-steps">
              {NEXT.map(([b, s], i) => <li key={b}><span className="n">0{i + 1}</span><div><b>{b}</b><span>{s}</span></div></li>)}
            </ol>
            <div className="reach">
              <a href={`tel:${CONTACT.tel}`}><small>Call us</small>{CONTACT.phone}</a>
              <a href={`mailto:${CONTACT.email}`}><small>Email</small>{CONTACT.email}</a>
            </div>
            <p className="safe">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
              <span>We only use your health details to plan your session. <em className="ph">Privacy policy · Q3</em></span>
            </p>
          </Reveal>
          <Reveal delay={0.1}><TrialForm /></Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
