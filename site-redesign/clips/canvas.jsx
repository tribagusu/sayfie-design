// Stands in for the Canvas a scene imports from "@react-three/fiber": like Cardboard's, it owns the frame loop and the pixel ratio and applies `camera` ({ position, fov, lookAt, rotation, near, far }) on every render.
import { Canvas as FiberCanvas, useThree } from "fiber-real";
import { useLayoutEffect } from "react";

function Rig({ camera }) {
  const view = useThree((state) => state.camera);
  useLayoutEffect(() => {
    if (camera.position) view.position.set(...camera.position);
    if (camera.fov !== undefined) view.fov = camera.fov;
    if (camera.near !== undefined) view.near = camera.near;
    if (camera.far !== undefined) view.far = camera.far;
    if (camera.rotation) view.rotation.set(...camera.rotation);
    else view.lookAt(...(camera.lookAt ?? [0, 0, 0]));
    view.updateProjectionMatrix();
  });
  return null;
}

export function Canvas({ camera = {}, children, ...rest }) {
  return (
    <FiberCanvas {...rest} dpr={1} frameloop="always" camera={{ position: camera.position, fov: camera.fov }}>
      <Rig camera={camera} />
      {children}
    </FiberCanvas>
  );
}
