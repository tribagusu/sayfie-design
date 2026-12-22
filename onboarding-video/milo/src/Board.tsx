import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ensureFonts, FONT_FAMILY } from "./lib/fonts";

ensureFonts();

const KEYS: [number, string, string][] = [
  [15, "1  Side, 0.5 s", "Milo holds his phone out"],
  [64, "2  Camera moves, 2.1 s", "up over his head, to the phone"],
  [96, "3  Tap Record, 3.2 s", "thumb on the edge, a ring on Record"],
  [125, "4  Recording, 4.2 s", "the script scrolls, his mouth talks"],
  [158, "5  Pause, 5.3 s", "the script holds, he smiles"],
];
const W = 540;
const H = 720;
export const BOARD = { width: 20 + KEYS.length * (W + 20), height: 110 + H + 110 };

/** A keyframe board for review: the stills in public/keys, rendered from the making composition. */
export const Board: React.FC = () => (
  <AbsoluteFill style={{ background: "#111", fontFamily: FONT_FAMILY, color: "white" }}>
    <div style={{ position: "absolute", left: 20, top: 26, fontSize: 44, fontWeight: 700 }}>1. Making, Milo (Oziland style), keyframes</div>
    {KEYS.map(([f, t, s], i) => (
      <div key={f} style={{ position: "absolute", left: 20 + i * (W + 20), top: 110, width: W }}>
        <Img src={staticFile(`keys/k-${f}.png`)} style={{ width: W, height: H, display: "block", borderRadius: 12 }} />
        <div style={{ fontSize: 28, fontWeight: 700, marginTop: 18 }}>{t}</div>
        <div style={{ fontSize: 21, fontWeight: 700, color: "#bbb", marginTop: 8 }}>{s}</div>
      </div>
    ))}
  </AbsoluteFill>
);
