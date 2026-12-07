"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { EASE } from "../motion";

// The glowing line that draws across the 4 partnership steps.
export function FlowBar() {
  return (
    <motion.div className="bar" aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1.8, ease: EASE }} />
  );
}

/** Partnership enquiry form. Validates required fields, then thanks the user. */
export function EnquiryForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let first: HTMLElement | null = null;
    e.currentTarget.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("[required]").forEach((el) => {
      const good = el instanceof HTMLInputElement && el.type === "checkbox" ? el.checked
        : el instanceof HTMLInputElement && el.type === "email" ? /^\S+@\S+\.\S+$/.test(el.value) : el.value.trim() !== "";
      el.closest(".fld")?.classList.toggle("bad", !good);
      el.setAttribute("aria-invalid", String(!good));
      if (!good && !first) first = el;
    });
    if (first) return (first as HTMLElement).focus();
    // shortcut: no backend yet, so nothing is sent. Wire this to the partnerships inbox/CRM (brain Q22) before launch.
    setSent(true);
  };
  const clear = (e: React.FormEvent) => (e.target as HTMLElement).closest(".fld")?.classList.remove("bad");

  if (sent) {
    return (
      <div className="enq-done" tabIndex={-1} ref={(el) => el?.focus()} aria-live="polite">
        <span className="eyebrow">Request sent</span>
        <h3>Thank you, we&apos;ll be in touch</h3>
        <p>We&apos;ll reply within 24 hours to arrange a call.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} onInput={clear} onChange={clear} noValidate>
      <div className="stack">
        <div className="fld"><label htmlFor="clinic">Clinic or hospital name <b>*</b></label><input className="inp" id="clinic" name="clinic" autoComplete="organization" required aria-describedby="clinic-err" /><span className="err" id="clinic-err">Please enter your clinic&apos;s name.</span></div>
        <div className="grid2">
          <div className="fld"><label htmlFor="cname">Your name <b>*</b></label><input className="inp" id="cname" name="name" autoComplete="name" required aria-describedby="cname-err" /><span className="err" id="cname-err">Please enter your name.</span></div>
          <div className="fld"><label htmlFor="role">Your role</label>
            <select className="inp" id="role" name="role" defaultValue=""><option value="">Select…</option>{["Owner / director", "Physiotherapist", "Hospital administrator", "Other"].map((r) => <option key={r}>{r}</option>)}</select></div>
        </div>
        <div className="grid2">
          <div className="fld"><label htmlFor="cemail">Work email <b>*</b></label><input className="inp" id="cemail" name="email" type="email" autoComplete="email" required aria-describedby="cemail-err" /><span className="err" id="cemail-err">Please enter a valid email.</span></div>
          <div className="fld"><label htmlFor="cphone">Phone</label><input className="inp" id="cphone" name="phone" type="tel" autoComplete="tel" /></div>
        </div>
        <div className="grid2">
          <div className="fld"><label htmlFor="ccity">City &amp; country <b>*</b></label><input className="inp" id="ccity" name="city" placeholder="e.g. Lahore, Pakistan" required aria-describedby="ccity-err" /><span className="err" id="ccity-err">Please tell us where you are.</span></div>
          <div className="fld"><label htmlFor="cpat">Lower-limb rehab patients a month</label>
            <select className="inp" id="cpat" name="patients" defaultValue=""><option value="">Select…</option>{["Fewer than 10", "10–25", "25–50", "More than 50"].map((r) => <option key={r}>{r}</option>)}</select></div>
        </div>
        <div className="fld"><label htmlFor="cmsg">Anything you&apos;d like us to know?</label><textarea className="inp" id="cmsg" name="message" /></div>
        <div className="fld">
          <label className="f-consent"><input type="checkbox" name="consent" required aria-describedby="cconsent-err" /><span>I agree that STRYDEX may contact me about a partnership, as described in the <a href="#">Privacy Policy</a>. <em className="ph">Q3</em></span></label>
          <span className="err" id="cconsent-err">Please agree so we can contact you.</span>
        </div>
        <button className="btn btn-primary" type="submit" style={{ justifySelf: "start" }}>Request a call <span className="arr">→</span></button>
      </div>
    </form>
  );
}
