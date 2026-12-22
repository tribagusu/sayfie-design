import React from "react";
import { Composition } from "remotion";
import { Making, MAKING } from "./Making";
import { Board, BOARD } from "./Board";
import { Still, STILLS, type Shot } from "./Stills";

export const Root: React.FC = () => (
  <>
    <Composition id="making" component={Making} width={MAKING.width} height={MAKING.height} fps={MAKING.fps} durationInFrames={MAKING.frames} />
    <Composition id="board" component={Board} width={BOARD.width} height={BOARD.height} fps={30} durationInFrames={1} />
    {(Object.keys(STILLS) as Shot[]).map((shot) => (
      <Composition key={shot} id={`still-${shot}`} component={Still} defaultProps={{ shot }} width={STILLS[shot].width} height={STILLS[shot].height} fps={30} durationInFrames={1} />
    ))}
  </>
);
