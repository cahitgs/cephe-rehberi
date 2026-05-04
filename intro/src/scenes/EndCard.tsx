import React from "react";
import { useCurrentFrame, interpolate, AbsoluteFill, spring, useVideoConfig } from "remotion";
import { COLOR, FONT } from "../theme";

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const titleScale = spring({ frame, fps, config: { damping: 20, stiffness: 100 } });

  const ctaOpacity = interpolate(frame, [40, 80], [0, 1], { extrapolateRight: "clamp" });
  const dashAnimate = (frame % 60) / 60;

  // Mühür "BAŞLA" kırmızı kart
  const stampOpacity = interpolate(frame, [70, 100], [0, 1], { extrapolateRight: "clamp" });
  const stampRotate = interpolate(frame, [70, 110], [-12, -4], { extrapolateRight: "clamp" });
  const stampScale = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 8, stiffness: 180 },
    from: 2.2,
    to: 1,
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 38,
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          fontFamily: FONT.serif,
          fontWeight: 900,
          fontSize: 96,
          letterSpacing: "-0.025em",
          color: COLOR.ink,
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        Saha tarihçisi
        <br />
        seni bekliyor.
      </div>

      <div
        style={{
          opacity: ctaOpacity,
          fontFamily: FONT.body,
          fontStyle: "italic",
          fontSize: 38,
          color: COLOR.inkMuted,
          letterSpacing: "0.02em",
          marginTop: 8,
        }}
      >
        — Cephe Rehberi · 1914-1918
      </div>

      {/* Tarih şeridi */}
      <div
        style={{
          opacity: ctaOpacity,
          width: 700,
          height: 2,
          background: COLOR.ink,
          opacity: 0.5,
          marginTop: 4,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: `${dashAnimate * 100}%`,
            top: -3,
            width: 40,
            height: 8,
            background: COLOR.stamp,
            transform: "translateX(-50%)",
          }}
        />
      </div>

      {/* "BAŞLA" mühür */}
      <div
        style={{
          marginTop: 30,
          opacity: stampOpacity,
          transform: `rotate(${stampRotate}deg) scale(${stampScale})`,
          padding: "22px 56px",
          border: `5px double ${COLOR.stamp}`,
          color: COLOR.stamp,
          fontFamily: FONT.stencil,
          fontSize: 48,
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          background: "rgba(255, 250, 235, 0.4)",
          textShadow: "1px 1px 0 rgba(122,30,30,0.25)",
        }}
      >
        ▣ Başla
      </div>
    </AbsoluteFill>
  );
};
