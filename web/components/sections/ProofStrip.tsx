const NAMES = ["NUST", "Clinic Partner", "Hospital Partner", "Accelerator", "Research Lab", "Rehab Network"];

// Infinite marquee; names are placeholders until real logos arrive (brain Q5).
export function ProofStrip() {
  return (
    <div className="proof">
      <div className="wrap">
        <span className="proof-label">Born at NUST · Trusted by rehab teams <em className="ph">Real logos</em></span>
        <div className="marquee" aria-label="Partners">
          <div className="marquee-track">
            {[...NAMES, ...NAMES].map((n, i) => <b key={i} aria-hidden={i >= NAMES.length}>{n}</b>)}
          </div>
        </div>
      </div>
    </div>
  );
}
