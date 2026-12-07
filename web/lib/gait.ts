// Sagittal joint angles (degrees) over one gait cycle, t in [0,1), 0 = heel strike.
// Shaped after typical normative curves; used for illustrative animation only.
export function gait(t: number) {
  t = ((t % 1) + 1) % 1;
  const g = (m: number, s: number) => {
    const d = (((t - m) % 1) + 1.5) % 1 - 0.5;
    return Math.exp(-(d * d) / (2 * s * s));
  };
  return {
    hip: 10 + 20 * Math.cos(2 * Math.PI * t),
    knee: 5 + 15 * g(0.15, 0.05) + 58 * g(0.72, 0.09),
  };
}

// Recovery progress p (0 = week 1, 1 = week 8) -> how impaired the walk looks.
export function recoveryParams(p: number) {
  return {
    hipAmp: 0.55 + 0.45 * p,
    kneeAmp: 0.3 + 0.7 * p,
    lean: 3 + 14 * (1 - p),
    period: 2.4 - 1.2 * p, // seconds per stride
    assist: Math.round(85 - 70 * p),
    symmetry: Math.round(58 + 38 * p),
    cadence: Math.round(48 + 42 * p),
    week: 1 + Math.floor(p * 7.99),
  };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
