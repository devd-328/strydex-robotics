"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT, IMG, JOINTS, NAV, READOUT } from "@/lib/content";
import { clamp01, recoveryParams } from "@/lib/gait";

// Gait-like wave across the bar (8 strides), drawn as scroll progress.
let WAVE = "";
for (let x = 0; x <= 1000; x += 5) WAVE += `${x ? "L" : "M"}${x} ${(5 + 3.5 * Math.sin((x / 1000) * Math.PI * 16)).toFixed(2)}`;

const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * "Island" HUD navbar (brain D16). Full bar at the top of the page; on scroll it collapses into a live
 * readout of the current section, and expands again on hover or keyboard focus. Docks to the bottom on
 * small screens. The menu button opens a full-screen menu where each link lights up an exoskeleton joint.
 */
export function Header() {
  const [mini, setMini] = useState(false);
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(0); // index into READOUT
  const [week, setWeek] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState<string | null>(null);
  const [target, setTarget] = useState<{ left: number; width: number } | null>(null);

  const wave = useRef<SVGPathElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstMenuLink = useRef<HTMLAnchorElement>(null);

  const navIndex = NAV.findIndex((n) => n.id === READOUT[active].id);

  // scroll: collapse state, active section, recovery week, wave progress
  useEffect(() => {
    const len = wave.current?.getTotalLength() ?? 0;
    if (wave.current) wave.current.style.strokeDasharray = String(len);
    const on = () => {
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      if (wave.current) wave.current.style.strokeDashoffset = String(len * (1 - y / Math.max(1, max)));
      setMini(y > 80);
      const mid = y + innerHeight * 0.45;
      let i = 0;
      READOUT.forEach((s, k) => { const el = document.getElementById(s.id); if (el && el.offsetTop <= mid) i = k; });
      setActive(i);
      const rec = document.getElementById("recovery");
      setWeek(READOUT[i].id === "recovery" && rec ? recoveryParams(clamp01((y - rec.offsetTop) / (rec.offsetHeight - innerHeight))).week : null);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  // HUD brackets follow the active link (re-measured after the bar finishes resizing)
  const measure = useCallback(() => {
    const a = links.current[navIndex];
    setTarget(a ? { left: a.offsetLeft, width: a.offsetWidth } : null);
  }, [navIndex]);
  useEffect(() => { measure(); }, [measure, mini, hover]);

  // menu: lock scroll, Escape closes, focus moves in and back out
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const t = setTimeout(() => firstMenuLink.current?.focus(), 300);
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", esc);
    return () => { clearTimeout(t); window.removeEventListener("keydown", esc); };
  }, [open]);
  const close = () => { setOpen(false); setLit(null); menuBtn.current?.focus(); };

  const canHover = () => matchMedia("(hover: hover) and (min-width: 1101px)").matches;
  const readout = `${pad2(active)} · ${READOUT[active].name}`;

  const expand = () => canHover() && setHover(true);

  const menuButton = (
    <button className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="exo-menu" onClick={(e) => { menuBtn.current = e.currentTarget; setOpen(true); }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 8h16M4 16h10" /></svg>
    </button>
  );

  return (
    <>
      <header
        className={`island${mini ? " mini" : ""}${mini && hover ? " expand" : ""}`}
        onPointerLeave={() => setHover(false)}
        onTransitionEnd={(e) => e.propertyName === "width" && measure()}
      >
        <div className="layer full">
          {/* eslint-disable-next-line @next/next/no-img-element -- small logo */}
          <a href="#top" className="logo" aria-label="STRYDEX home"><img src={IMG.logo} alt="STRYDEX" width={130} height={22} /></a>
          <nav aria-label="Main">
            <ul className="links">
              <li className="target" aria-hidden="true" style={target ? { left: target.left, width: target.width, opacity: 1 } : undefined} />
              {NAV.map((n, i) => (
                <li key={n.id}>
                  <a ref={(el) => { links.current[i] = el; }} href={`#${n.id}`} className={navIndex === i ? "on" : undefined} aria-current={navIndex === i ? "true" : undefined}>
                    <i>{pad2(i + 1)}</i>{n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#start" className="cta">Book a Trial →</a>
          {menuButton}
        </div>

        <div className="layer mini-l">
          {/* hover-expand only from logo/readout: the island is centred, so expanding moves the menu button */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <a href="#top" className="logo" aria-label="STRYDEX home" onPointerEnter={expand}><img src={IMG.logo} alt="" width={130} height={22} /></a>
          <div className="readout" aria-live="polite" onPointerEnter={expand}>
            <i className="dot" aria-hidden="true" />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={readout} className="val" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <span className="num">{pad2(active)}</span> · {READOUT[active].name}
              </motion.span>
            </AnimatePresence>
            {week !== null && <><span className="sep" aria-hidden="true" /><span className="val">Week {pad2(week)}</span></>}
          </div>
          <a href="#start" className="cta mini-cta">Book</a>
          {menuButton}
        </div>

        <svg className="wave" viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">
          <path className="bg" d={WAVE} /><path ref={wave} className="fg" d={WAVE} />
        </svg>
      </header>

      <div className={`exo-menu${open ? " open" : ""}`} id="exo-menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open}>
        <div className="menu-top">
          <span className="tag">● STRYDER-R · NAVIGATION</span>
          <button className="close" aria-label="Close menu" onClick={close}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </div>
        <div>
          <ul className="m-links">
            {NAV.map((n, i) => (
              <li key={n.id}>
                <a ref={i === 0 ? firstMenuLink : undefined} href={`#${n.id}`} style={{ "--i": i } as React.CSSProperties} className={lit === n.joint ? "lit" : undefined}
                  onPointerEnter={() => setLit(n.joint)} onFocus={() => setLit(n.joint)} onPointerLeave={() => setLit(null)} onBlur={() => setLit(null)}
                  onClick={() => { setOpen(false); setLit(null); }}>
                  <i>{pad2(i + 1)}</i>{n.label}<small>→ {n.joint}</small>
                </a>
              </li>
            ))}
          </ul>
          <div className="m-foot">
            <a href="#start" className="cta" onClick={() => setOpen(false)}>Book a free trial →</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          </div>
        </div>
        <div className="m-stage" aria-hidden="true">
          <div className="ring" />
          <div className={`m-exo${lit ? " any" : ""}`}>
            <Image src={IMG.exo} alt="" fill sizes="(max-width: 1100px) 40vw, 30vw" />
            {JOINTS.map((j) => (
              <i key={j.name} className={`joint${lit === j.name || lit === "FULL_SYSTEM" ? " lit" : ""}`} style={{ left: j.left, top: j.top }}><span>{j.name}</span></i>
            ))}
          </div>
          <span className="m-caption">HOVER A LINK TO LOCATE IT ON THE SYSTEM</span>
        </div>
      </div>
    </>
  );
}
