import React from "react";
import { useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { COLOR, FONT } from "../theme";

export const ClassifiedBar: React.FC = () => {
  const frame = useCurrentFrame();

  // 0-30: yukarıdan kayar, 30+: yerine oturur ve nabız atar
  const slideY = interpolate(frame, [0, 30], [-80, 0], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Nabız atan kırmızı nokta
  const pulse =
    0.55 + 0.45 * Math.abs(Math.sin((frame / 30) * Math.PI * 0.6));

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 60,
          transform: `translateY(${slideY}px)`,
          opacity,
          background: `repeating-linear-gradient(135deg, ${COLOR.ink} 0 22px, ${COLOR.inkSoft} 22px 44px)`,
          borderBottom: `3px solid ${COLOR.stampDark}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 36px",
          color: COLOR.paper,
          fontFamily: FONT.stencil,
          fontSize: 18,
          letterSpacing: "0.32em",
          textTransform: "uppercase",
        }}
      >
        <span style={{ display: "flex", alignItems: "center" }}>
          <span
            style={{
              display: "inline-block",
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: COLOR.stamp,
              boxShadow: `0 0 14px ${COLOR.stamp}`,
              marginRight: 16,
              opacity: pulse,
            }}
          />
          Saha Sevkiyatı · Field Dispatch · No. 1914-VII
        </span>
        <span style={{ opacity: 0.78, fontSize: 16 }}>
          Sınıflandırma · Eğitim Materyali
        </span>
      </div>
    </AbsoluteFill>
  );
};
