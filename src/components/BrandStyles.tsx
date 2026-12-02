import React, { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

export const PALETTE = {
  white: "#FFFFFF",
  black: "#111111",
  darkGray: "#4A4A4A",
  midGray: "#9A9A9A",
  lightGray: "#F0F0F0",
  orange: "#FF6A00",
} as const;

export const FONTS = {
  helvetica: '"BrandHelvetica", "Helvetica Neue", Arial, sans-serif',
  garamond: '"BrandGaramond", "EB Garamond", Garamond, Georgia, serif',
} as const;

export const TYPE_SCALE = {
  title: 96,
  heading: 64,
  body: 44,
  caption: 38,
} as const;

let fontsLoadedPromise: Promise<void> | null = null;

function ensureBrandFonts(): Promise<void> {
  if (fontsLoadedPromise) {
    return fontsLoadedPromise;
  }

  const faces = [
    new FontFace(
      "BrandHelvetica",
      `url(${staticFile("fonts/Helvetica.ttf")})`,
      { weight: "400", style: "normal" }
    ),
    new FontFace(
      "BrandHelvetica",
      `url(${staticFile("fonts/Helvetica-Bold.ttf")})`,
      { weight: "700", style: "normal" }
    ),
    new FontFace(
      "BrandHelvetica",
      `url(${staticFile("fonts/Helvetica-Oblique.ttf")})`,
      { weight: "400", style: "italic" }
    ),
    new FontFace(
      "BrandHelvetica",
      `url(${staticFile("fonts/Helvetica-BoldOblique.ttf")})`,
      { weight: "700", style: "italic" }
    ),
    new FontFace(
      "BrandGaramond",
      `url(${staticFile("fonts/EBGaramond.otf")})`,
      { weight: "400", style: "normal" }
    ),
  ];

  fontsLoadedPromise = Promise.all(
    faces.map(async (face) => {
      const loaded = await face.load();
      document.fonts.add(loaded);
    })
  ).then(() => document.fonts.ready.then(() => undefined));

  return fontsLoadedPromise;
}

export const BrandFontLoader: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("Loading brand fonts"));

  useEffect(() => {
    let active = true;
    ensureBrandFonts()
      .then(() => {
        if (active) {
          setReady(true);
          continueRender(handle);
        }
      })
      .catch((err) => {
        console.error("Failed to load brand fonts", err);
        if (active) {
          setReady(true);
          continueRender(handle);
        }
      });
    return () => {
      active = false;
    };
  }, [handle]);

  return ready ? <>{children}</> : null;
};
