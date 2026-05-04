import React from "react";
import { AbsoluteFill } from "remotion";
import { COLOR } from "../theme";

const grainSvg = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'>
    <filter id='n'>
      <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/>
      <feColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.08 0 0 0 0 0.05 0 0 0 0.55 0'/>
    </filter>
    <rect width='100%' height='100%' filter='url(#n)' opacity='0.55'/>
  </svg>`
)}`;

export const PaperBackground: React.FC = () => {
  return (
    <>
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 18% 12%, rgba(255, 246, 222, 0.6), transparent 60%),
            radial-gradient(ellipse 70% 55% at 88% 88%, rgba(122, 30, 30, 0.08), transparent 65%),
            radial-gradient(ellipse 60% 50% at 50% 50%, rgba(58, 70, 48, 0.06), transparent 70%),
            radial-gradient(circle at 30% 20%, ${COLOR.paper} 0%, ${COLOR.paperDeep} 100%)
          `,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `url("${grainSvg}")`,
          opacity: 0.35,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />
      {/* Hafif yatay tarama çizgileri — eski film hissi */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(60, 45, 25, 0.04) 0px, rgba(60, 45, 25, 0.04) 1px, transparent 1px, transparent 4px)",
          opacity: 0.55,
          pointerEvents: "none",
        }}
      />
    </>
  );
};
