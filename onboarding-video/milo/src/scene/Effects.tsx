import React, { useEffect, useLayoutEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { continueRender, delayRender } from "remotion";
import { Bloom, DepthOfField, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import type * as THREE from "three";

/**
 * Post-processing: shallow depth of field on close shots (background turns
 * into bokeh), soft bloom on fire / lit windows, vignette, ACES tone mapping.
 * `quality: "draft"` skips DoF for fast previews.
 */
export const Effects: React.FC<{
  focus: THREE.Vector3;
  dof: number;
  bloom: number;
  quality: "draft" | "final";
}> = ({ focus, dof, bloom, quality }) => {
  const dofRef = useRef<DepthOfFieldEffect>(null);
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    const e = dofRef.current;
    if (!e) return;
    e.cocMaterial.adoptCameraSettings(camera);
    if (!e.target) e.target = focus.clone();
    else e.target.copy(focus);
    e.bokehScale = dof;
  });
  return (
    <EffectComposer multisampling={0}>
      {quality === "final" ? (
        <DepthOfField ref={dofRef} worldFocusRange={1.6} bokehScale={dof} resolutionScale={0.6} />
      ) : (
        <></>
      )}
      <Bloom intensity={bloom} luminanceThreshold={0.62} luminanceSmoothing={0.2} mipmapBlur />
      <Vignette offset={0.28} darkness={0.55} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
};

/**
 * Remotion advances R3F once per frame BEFORE the EffectComposer has finished
 * mounting, so the very first frame a browser tab renders would come out
 * blank. Mount this AFTER <Effects/>: it renders one extra time, once per tab.
 */
export const ComposerWarmup: React.FC = () => {
  const advance = useThree((s) => s.advance);
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    // Wait two animation frames so the composer's passes exist, then re-render.
    const handle = delayRender("EffectComposer warm-up");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        advance(performance.now());
        continueRender(handle);
      }),
    );
  });
  return null;
};
