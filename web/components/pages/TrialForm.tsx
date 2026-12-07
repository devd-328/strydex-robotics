"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const CONDITIONS = ["Spinal cord injury", "Stroke", "Brain injury", "Multiple sclerosis", "Orthopedic / sports injury"];
// The 13 focus areas from the live /trial form, shortened.
const FOCUS = [
  "Re-train walking pattern", "Weight shifting & balance", "Step initiation on weak side", "Joint stabilization",
  "Weight-bearing after injury", "Walking posture & strain", "Weight-supported walking", "Stimulate partially working muscles",
  "Spinal reflex pathways", "Strengthen weak muscles", "Prevent muscle atrophy", "Retrain nervous system", "Posture & walking balance",
];
const LOCATIONS = [
  { v: "Our clinic", d: "Visit a STRYDEX site", ph: "Address" },
  { v: "Your hospital", d: "Where you already get therapy" },
  { v: "Home visit", d: "We come to you" },
  { v: "Virtual consultation", d: "Talk to us online first" },
];
const COUNTRIES = ["Australia", "Canada", "China", "Denmark", "France", "Germany", "India", "Italy", "Japan", "Netherlands", "Norway", "Saudi Arabia", "Singapore", "South Korea", "Spain", "Sweden", "Turkey", "UAE", "United States", "Other"];
const STEPS = ["You", "Condition", "Scheduling"];

type Row = [string, string];

function Field({ id, label, required, err, hint, children }: { id?: string; label: React.ReactNode; required?: boolean; err?: string; hint?: string; children: React.ReactNode }) {
  const Lbl = id ? "label" : "span";
  return (
    <div className="fld">
      <Lbl {...(id ? { htmlFor: id } : { className: "lbl" })}>{label}{required && <> <b>*</b></>}{hint && <span className="hint"> {hint}</span>}</Lbl>
      {children}
      {err && <span className="err" id={id ? `${id}-err` : undefined}>{err}</span>}
    </div>
  );
}

/** 3-step trial booking (brain D17). Values stay in the DOM (uncontrolled); each step is checked before moving on. */
export function TrialForm() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<Row[] | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const sets = useRef<(HTMLFieldSetElement | null)[]>([]);
  const panel = useRef<HTMLElement>(null);
  const moved = useRef(false);
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  // after a step change: bring the form into view and focus its first field
  useEffect(() => {
    if (!moved.current) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.current?.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
    sets.current[step]?.querySelector<HTMLElement>("input:not([type=radio]):not([type=checkbox]),select,textarea,input")?.focus({ preventScroll: true });
  }, [step]);

  const valid = (n: number) => {
    const fs = sets.current[n];
    if (!fs) return false;
    let first: HTMLElement | null = null;
    fs.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("[required]").forEach((el) => {
      const good = el instanceof HTMLInputElement && el.type === "radio"
        ? !!fs.querySelector(`input[name="${el.name}"]:checked`)
        : el instanceof HTMLInputElement && el.type === "checkbox" ? el.checked : el.value.trim() !== "";
      el.closest(".fld")?.classList.toggle("bad", !good);
      el.setAttribute("aria-invalid", String(!good));
      if (!good && !first) first = el;
    });
    (first as HTMLElement | null)?.focus();
    return !first;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid(step)) return;
    moved.current = true;
    if (step < 2) return setStep(step + 1);
    const d = new FormData(form.current!);
    const g = (k: string) => String(d.get(k) ?? "");
    // shortcut: no backend yet, so nothing is sent. Wire this to the booking inbox/CRM (brain Q22) before launch.
    setDone([["Patient", g("name")], ["Phone", g("phone")], ["Condition", g("cond")], ["Where", g("loc")], ["Date", `${g("date")} · ${g("time")}`], ["City", `${g("city")}, ${g("country")}`]]);
  };

  const clear = (e: React.FormEvent) => (e.target as HTMLElement).closest(".fld")?.classList.remove("bad");

  return (
    <section className="panel" id="form" ref={panel} aria-labelledby="formTitle">
      <h2 id="formTitle" className="sr-only">Trial booking form</h2>
      {done ? (
        <div className="done-box" tabIndex={-1} ref={(el) => el?.focus()} aria-live="polite">
          <div className="done-tick"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" /></svg></div>
          <h2>You&apos;re booked in for a call</h2>
          <p>Thank you. We&apos;ll phone you within 24 hours to confirm your free trial.</p>
          <div className="summary">{done.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
          <Link href="/" className="btn btn-ghost">Back to home</Link>
        </div>
      ) : (
        <>
          <ol className="stepper" aria-label="Progress">
            {STEPS.map((s, i) => (
              <li key={s} className={i < step ? "done" : i === step ? "now" : undefined} aria-current={i === step ? "step" : undefined}>Step {i + 1}<b>{s}</b></li>
            ))}
          </ol>
          <form ref={form} onSubmit={submit} onInput={clear} onChange={clear} noValidate>
            <fieldset className="fstep" hidden={step !== 0} ref={(el) => { sets.current[0] = el; }}>
              <h2>About you</h2>
              <p>Tell us who the trial is for and how to reach you.</p>
              <div className="stack">
                <Field label="Who is the trial for?">
                  <div className="choices" role="radiogroup" aria-label="Who is the trial for?">
                    {["Myself", "Someone I care for"].map((v, i) => <label key={v} className="choice"><input type="radio" name="for" value={v} defaultChecked={i === 0} /><span>{v}</span></label>)}
                  </div>
                </Field>
                <Field id="name" label="Patient's full name" required err="Please enter a name."><input className="inp" id="name" name="name" autoComplete="name" required aria-describedby="name-err" /></Field>
                <div className="grid2">
                  <Field id="phone" label="Phone" required err="We need a number to call you."><input className="inp" id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+92 300 0000000" required aria-describedby="phone-err" /></Field>
                  <Field id="email" label="Email" hint="(optional)"><input className="inp" id="email" name="email" type="email" autoComplete="email" /></Field>
                </div>
                <div className="grid2">
                  <Field id="age" label="Age" required err="Please enter an age."><input className="inp" id="age" name="age" type="number" min={1} max={110} inputMode="numeric" required aria-describedby="age-err" /></Field>
                  <Field id="gender" label="Gender" required err="Please choose one.">
                    <select className="inp" id="gender" name="gender" required defaultValue="" aria-describedby="gender-err">
                      <option value="">Select…</option>{["Male", "Female", "Other", "Prefer not to say"].map((g) => <option key={g}>{g}</option>)}
                    </select>
                  </Field>
                </div>
              </div>
            </fieldset>

            <fieldset className="fstep" hidden={step !== 1} ref={(el) => { sets.current[1] = el; }}>
              <h2>Your condition</h2>
              <p>This helps the physiotherapist prepare. Share only what you&apos;re comfortable with.</p>
              <div className="stack">
                <Field label="Main condition" required err="Please choose the closest match.">
                  <div className="choices cards" role="radiogroup" aria-label="Main condition">
                    {CONDITIONS.map((c, i) => <label key={c} className="choice"><input type="radio" name="cond" value={c} required={i === 0} /><span><b>{c}</b></span></label>)}
                    <label className="choice"><input type="radio" name="cond" value="Other / not sure" /><span><b>Other / not sure</b><small>Tell us below</small></span></label>
                  </div>
                </Field>
                <Field id="diag" label="Diagnosis in your own words" required err="A short description helps us prepare.">
                  <textarea className="inp" id="diag" name="diag" placeholder="e.g. Left-side weakness after a stroke in March" required aria-describedby="diag-err" />
                </Field>
                <Field label="What would you like to work on?" hint="(pick any)">
                  <div className="choices focus">
                    {FOCUS.map((f) => <label key={f} className="choice"><input type="checkbox" name="focus" value={f} /><span>{f}</span></label>)}
                  </div>
                </Field>
              </div>
            </fieldset>

            <fieldset className="fstep" hidden={step !== 2} ref={(el) => { sets.current[2] = el; }}>
              <h2>When &amp; where</h2>
              <p>Pick what suits you. We&apos;ll confirm the exact time on the phone.</p>
              <div className="stack">
                <Field label="Where would you like the trial?">
                  <div className="choices cards" role="radiogroup" aria-label="Location">
                    {LOCATIONS.map((l, i) => (
                      <label key={l.v} className="choice"><input type="radio" name="loc" value={l.v} defaultChecked={i === 0} />
                        <span><b>{l.v}</b><small>{l.d}{l.ph && <em className="ph">{l.ph}</em>}</small></span></label>
                    ))}
                  </div>
                </Field>
                <div className="grid2">
                  <Field id="country" label="Country" required err="Please choose a country.">
                    <select className="inp" id="country" name="country" required defaultValue="" aria-describedby="country-err">
                      <option value="">Select…</option><option>Pakistan</option><option>United Kingdom</option><option disabled>──────────</option>
                      {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field id="city" label="City" required err="Please enter a city."><input className="inp" id="city" name="city" autoComplete="address-level2" required aria-describedby="city-err" /></Field>
                </div>
                <div className="grid2">
                  <Field id="date" label="Preferred date" required err="Please pick a date."><input className="inp" id="date" name="date" type="date" min={today || undefined} required aria-describedby="date-err" /></Field>
                  <Field label="Preferred time" required>
                    <div className="choices" role="radiogroup" aria-label="Preferred time">
                      {["Morning", "Afternoon", "Evening"].map((t, i) => <label key={t} className="choice"><input type="radio" name="time" value={t} defaultChecked={i === 0} /><span>{t}</span></label>)}
                    </div>
                  </Field>
                </div>
                <Field id="needs" label="Anything else we should know?"><textarea className="inp" id="needs" name="needs" placeholder="Mobility aids, accessibility needs, a carer joining you…" /></Field>
                <div className="fld">
                  <label className="f-consent"><input type="checkbox" name="consent" required aria-describedby="consent-err" /><span>I agree that STRYDEX may use these details to arrange my trial, as described in the <a href="#">Privacy Policy</a>. <em className="ph">Q3</em></span></label>
                  <span className="err" id="consent-err">Please agree so we can contact you.</span>
                </div>
              </div>
            </fieldset>

            <div className="nav-row">
              <span className="count">Step {step + 1} of 3</span>
              <div className="btns">
                {step > 0 && <button type="button" className="btn btn-ghost" onClick={() => { moved.current = true; setStep(step - 1); }}>← Back</button>}
                <button type="submit" className="btn btn-primary">{step === 2 ? "Book my free trial" : "Continue"} <span className="arr">→</span></button>
              </div>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
