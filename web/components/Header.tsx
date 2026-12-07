"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { IMG, NAV } from "@/lib/content";
import { EASE, Magnetic } from "./motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled || open ? " scrolled" : ""}`}>
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element -- small logo, no optimisation needed */}
          <a href="#top" className="logo" aria-label="STRYDEX home"><img src={IMG.logo} alt="STRYDEX" width={160} height={26} /></a>
          <nav className="main-nav" aria-label="Main">
            <ul>{NAV.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
          </nav>
          <div className="head-right">
            <Magnetic strength={0.2}><a href="#start" className="btn btn-primary head-cta">Book a Trial</a></Magnetic>
            <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
              </svg>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {NAV.map((n, i) => (
              <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05, ease: EASE }}>
                {n.label}<span>0{i + 1}</span>
              </motion.a>
            ))}
            <a href="#start" className="btn btn-primary" onClick={() => setOpen(false)}>Book a free trial →</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
