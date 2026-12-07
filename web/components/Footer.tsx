"use client";
import Link from "next/link";
import { useState } from "react";
import { CONTACT, IMG } from "@/lib/content";

export function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="news">
          <div>
            <h3>Follow the journey</h3>
            <p>Product updates, clinical milestones and news from our pilots, about once a month.</p>
          </div>
          {/* shortcut: no newsletter backend yet; the form only confirms locally. Wire to the client's mailing tool before launch. */}
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="field">
              <input type="email" placeholder="Your email address" aria-label="Email address" required />
              <button className="btn btn-primary" type="submit">Subscribe</button>
            </div>
            <label className="consent"><input type="checkbox" required /> <span>I agree to the <a href="#">Privacy Policy</a> and consent to receive updates.</span></label>
            {sent && <p className="form-ok" role="status">Thanks! You&apos;re on the list.</p>}
          </form>
        </div>
        <div className="fgrid">
          <div className="about">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.logo} alt="STRYDEX Robotics" width={160} height={26} style={{ height: 26, width: "auto", filter: "brightness(0) invert(1)" }} />
            <p>AI-powered exoskeletons that help people walk again, built in Pakistan and the United Kingdom.</p>
          </div>
          <div><h4>Explore</h4><ul><li><Link href="/#product">Product</Link></li><li><Link href="/#conditions">Conditions</Link></li><li><Link href="/#recovery">Recovery</Link></li><li><Link href="/#story">Our Story</Link></li></ul></div>
          <div><h4>Work with us</h4><ul><li><Link href="/trial">Book a Trial</Link></li><li><Link href="/clinics">For Clinics</Link></li><li><a href={`mailto:${CONTACT.email}?subject=Investor%20deck`}>Investors</a></li><li><a href={`mailto:${CONTACT.email}`}>Contact</a></li></ul></div>
          <div><h4>Contact</h4><ul><li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li><li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li><li><span>{CONTACT.hq}</span></li></ul></div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} STRYDEX Robotics. All rights reserved.</span>
          <nav aria-label="Legal"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></nav>
        </div>
      </div>
    </footer>
  );
}
