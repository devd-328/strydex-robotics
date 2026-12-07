import { gait } from "./gait";

type FigSpec = { hx: number; hy: number; L1: number; L2: number; L3: number; T: number; R: number; J: number; bob: number };
type Opts = { hipAmp: number; kneeAmp: number; lean: number };

const NS = "http://www.w3.org/2000/svg";
const rad = (d: number) => (d * Math.PI) / 180;
const P = (p: number[]) => p.map((v) => v.toFixed(1)).join(" ");

// Side-view SVG stick figure; the near leg wears the exoskeleton. Returns an updater.
export function makeFigure2D(g: SVGGElement, s: FigSpec) {
  g.innerHTML = "";
  const el = (tag: "path" | "circle", cls: string) => {
    const e = document.createElementNS(NS, tag);
    e.setAttribute("class", cls);
    g.appendChild(e);
    return e;
  };
  const farLeg = el("path", "f-far"), farArm = el("path", "f-far"), torso = el("path", "f-body"),
    head = el("circle", "f-body"), nearArm = el("path", "f-body"), nearLeg = el("path", "f-near"),
    exo = el("path", "f-exo"), jh = el("circle", "f-joint"), jk = el("circle", "f-joint");
  head.setAttribute("r", String(s.R));
  jh.setAttribute("r", String(s.J));
  jk.setAttribute("r", String(s.J));

  const leg = (x: number, y: number, a: number, k: number) => {
    const A = rad(a), B = rad(a - k);
    const K = [x + s.L1 * Math.sin(A), y + s.L1 * Math.cos(A)];
    const An = [K[0] + s.L2 * Math.sin(B), K[1] + s.L2 * Math.cos(B)];
    const F = [An[0] + s.L3 * Math.cos(B), An[1] - s.L3 * Math.sin(B)];
    return { K, d: `M${x} ${y.toFixed(1)}L${P(K)}L${P(An)}L${P(F)}` };
  };
  const arm = (sh: number[], a: number) => {
    const A = rad(a), E = [sh[0] + s.T * 0.45 * Math.sin(A), sh[1] + s.T * 0.45 * Math.cos(A)];
    const B = A + 0.45, H = [E[0] + s.T * 0.42 * Math.sin(B), E[1] + s.T * 0.42 * Math.cos(B)];
    return `M${P(sh)}L${P(E)}L${P(H)}`;
  };

  return (t: number, o: Opts) => {
    const hx = s.hx, hy = s.hy - s.bob * Math.cos(4 * Math.PI * t);
    const n = gait(t), f = gait(t + 0.5);
    const nh = 10 + (n.hip - 10) * o.hipAmp, nk = 5 + (n.knee - 5) * o.kneeAmp, L = rad(o.lean);
    const N = leg(hx, hy, nh, nk), Fl = leg(hx, hy, f.hip, f.knee);
    const sh = [hx + s.T * Math.sin(L), hy - s.T * Math.cos(L)];
    const off = s.R + s.T * 0.12;
    farLeg.setAttribute("d", Fl.d);
    nearLeg.setAttribute("d", N.d);
    exo.setAttribute("d", N.d);
    torso.setAttribute("d", `M${hx} ${hy.toFixed(1)}L${P(sh)}`);
    head.setAttribute("cx", (sh[0] + off * Math.sin(L)).toFixed(1));
    head.setAttribute("cy", (sh[1] - off * Math.cos(L)).toFixed(1));
    nearArm.setAttribute("d", arm(sh, -(nh - 10) * 0.9));
    farArm.setAttribute("d", arm(sh, -(f.hip - 10) * 0.9));
    jh.setAttribute("cx", String(hx));
    jh.setAttribute("cy", hy.toFixed(1));
    jk.setAttribute("cx", N.K[0].toFixed(1));
    jk.setAttribute("cy", N.K[1].toFixed(1));
    return { hip: nh, knee: nk };
  };
}
