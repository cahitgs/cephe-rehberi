import React from "react";
import { AbsoluteFill } from "remotion";

export const Vignette: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 50%, rgba(20, 12, 5, 0.45) 100%)",
        pointerEvents: "none",
      }}
    />
  );
};
