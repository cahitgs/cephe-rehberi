import React from "react";
import { useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { COLOR, FONT } from "../theme";

const TEXT = "Saha tarihçisinin günlüğünden — dokuz cephe, bir savaş, çoğul anlatılar.";

export const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();

  // Daktilo karakter karakter
  const charsRevealed = Math.min(TEXT.length, Math.floor(frame / 1.6));
  const cursorBlink = frame % 24 < 12;

  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [180, 240], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 530,
      }}
    >
      <div
        style={{
          opacity: opacity * fadeOut,
          maxWidth: 1300,
          padding: "20px 38px",
          fontFamily: FONT.body,
          fontStyle: "italic",
          fontSize: 44,
          lineHeight: 1.45,
          color: COLOR.inkSoft,
          textAlign: "center",
          letterSpacing: "0.005em",
        }}
      >
        {TEXT.slice(0, charsRevealed)}
        <span
          style={{
            display: "inline-block",
            width: 14,
            marginLeft: 4,
            color: COLOR.stamp,
            opacity: cursorBlink && charsRevealed < TEXT.length ? 1 : 0,
          }}
        >
          ▌
        </span>
      </div>
    </AbsoluteFill>
  );
};
