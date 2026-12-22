import { continueRender, delayRender, staticFile } from "remotion";

/**
 * Loads the bundled Inter Display fonts before any frame renders, so captions
 * and canvas textures (sign, face) never fall back to a system font.
 */
export const FONT_FAMILY = "OzInter";

let loaded = false;
export function ensureFonts() {
  if (loaded || typeof document === "undefined") return;
  loaded = true;
  const handle = delayRender("Loading fonts");
  const faces = [
    new FontFace(FONT_FAMILY, `url(${staticFile("fonts/InterDisplay-Bold.otf")})`, { weight: "700" }),
    new FontFace(FONT_FAMILY, `url(${staticFile("fonts/InterDisplay-Black.otf")})`, { weight: "900" }),
  ];
  Promise.all(faces.map((f) => f.load()))
    .then((fs) => {
      fs.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    })
    .catch((err) => {
      console.error("Font load failed", err);
      continueRender(handle);
    });
}
