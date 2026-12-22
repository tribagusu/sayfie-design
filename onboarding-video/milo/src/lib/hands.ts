/**
 * Tomo's fingered hands (Day 3 onward, episode `hands: "fingers"`). Stylised toy hands, not realistic: a soft palm,
 * four chunky two-joint fingers and a thumb. Each shape gives the curl (radians) of the two finger joints, and the
 * thumb's [swing toward the palm, joint 1, joint 2]. Rendered by src/scene/Castaway.tsx; the grip/pinch points the
 * shapes close around are in src/lib/rig.ts (HAND_POINTS).
 */
export type HandName = "relaxed" | "open" | "fist" | "grip" | "pinch" | "point" | "thumbs" | "claw" | "press";
export const HAND_NAMES: HandName[] = ["relaxed", "open", "fist", "grip", "pinch", "point", "thumbs", "claw", "press"];

export interface HandShape {
  /** index, middle, ring, pinky: [proximal, distal] curl */
  fingers: [number, number][];
  /** [swing toward the palm, joint 1 curl, joint 2 curl] */
  thumb: [number, number, number];
}

const all = (a: number, b: number): [number, number][] => [[a, b], [a, b], [a, b], [a, b]];

export const HAND_SHAPES: Record<HandName, HandShape> = {
  relaxed: { fingers: [[0.3, 0.35], [0.38, 0.42], [0.45, 0.48], [0.5, 0.52]], thumb: [0.3, 0.2, 0.2] },
  open: { fingers: [[0.04, 0.04], [0.02, 0.02], [0.04, 0.04], [0.07, 0.07]], thumb: [-0.35, 0.05, 0.05] },
  fist: { fingers: all(1.45, 1.5), thumb: [1.05, 0.55, 0.65] },
  // wrapped around a stick or branch (a handle ~4-5 cm thick sits at HAND_POINTS.grip)
  grip: { fingers: all(0.8, 0.85), thumb: [0.95, 0.45, 0.45] },
  // thumb and index tips meet at HAND_POINTS.pinch; the other fingers tucked
  pinch: { fingers: [[0.62, 0.55], [1.3, 1.35], [1.4, 1.4], [1.45, 1.45]], thumb: [0.7, 0.35, 0.3] },
  point: { fingers: [[0.04, 0.04], [1.45, 1.5], [1.45, 1.5], [1.45, 1.5]], thumb: [1.0, 0.55, 0.6] },
  thumbs: { fingers: all(1.42, 1.5), thumb: [-0.3, 0.02, 0.02] },
  // (revision 02) palm flat on a rock top, fingers hooked over its front edge, thumb on its side
  claw: { fingers: [[0.32, 1.05], [0.3, 1.1], [0.32, 1.1], [0.36, 1.15]], thumb: [0.75, 0.3, 0.3] },
  // (revision 02) palm pressed flat against the heavy basin's side wall, fingers straight down the wall
  press: { fingers: [[0.1, 0.06], [0.08, 0.05], [0.1, 0.06], [0.13, 0.08]], thumb: [-0.12, 0.05, 0.05] },
};

export function thumbRig(s: -1 | 1, h: HandShape): {root:[number,number,number];rotation:[number,number,number];scale:number} {
  const [a,b,c]=h.thumb;
  const pinch=Math.max(0,1-Math.max(Math.abs(a-.7)*8,Math.abs(b-.35)*10,Math.abs(c-.3)*10));
  return {root:[-s*.008,-.026-.019*pinch,.03-.006*pinch],rotation:[(-1.1+.7*a)*(1-pinch),0,-s*(.15+.45*Math.max(a,0))],scale:1+.2*pinch};
}

export const blendHand = (a: HandShape, b: HandShape, k: number): HandShape => ({
  fingers: a.fingers.map((f, i) => [f[0] + (b.fingers[i][0] - f[0]) * k, f[1] + (b.fingers[i][1] - f[1]) * k] as [number, number]),
  thumb: [0, 1, 2].map((i) => a.thumb[i] + (b.thumb[i] - a.thumb[i]) * k) as [number, number, number],
});
