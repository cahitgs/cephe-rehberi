import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig, AbsoluteFill } from "remotion";
import { COLOR, FONT } from "../theme";

export const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0-40: "1914 — 1918" stencil çıkar
  const dateOpacity = interpolate(frame, [0, 24], [0, 1], { extrapolateRight: "clamp" });
  const dateScale = spring({ frame, fps, config: { damping: 18, stiffness: 95 } });
  const dateLetterReveal = Math.min(11, Math.floor(frame / 3));
  const dateText = "1914 — 1918".slice(0, dateLetterReveal);

  // 60-150: Başlık (Cephe & Rehberi) yumuşak büyüyerek girer
  const titleOpacity = interpolate(frame, [60, 110], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [60, 130], [40, 0], {
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(frame, [60, 150], [0.94, 1], {
    extrapolateRight: "clamp",
  });

  // 130 sonrası ince çizgi alttan yayılır
  const lineProgress = interpolate(frame, [130, 200], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 60,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
        }}
      >
        {/* Tarih damgası */}
        <div
          style={{
            opacity: dateOpacity,
            transform: `scale(${dateScale})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 28px",
            background: COLOR.ink,
            color: COLOR.paper,
            fontFamily: FONT.stencil,
            fontSize: 30,
            letterSpacing: "0.45em",
          }}
        >
          {dateText}
          <span
            style={{
              display: "inline-block",
              width: 4,
              height: 30,
              background: COLOR.stamp,
              opacity: frame % 30 < 15 ? 1 : 0,
            }}
          />
        </div>

        {/* Ana başlık */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px) scale(${titleScale})`,
            fontFamily: FONT.serif,
            fontWeight: 900,
            fontSize: 220,
            lineHeight: 0.92,
            letterSpacing: "-0.025em",
            color: COLOR.ink,
            textAlign: "center",
          }}
        >
          Cephe
          <span
            style={{
              fontFamily: FONT.body,
              fontStyle: "italic",
              fontWeight: 400,
              color: COLOR.brass,
              fontSize: "0.78em",
              margin: "0 0.12em",
            }}
          >
            &
          </span>
          <em
            style={{
              fontStyle: "italic",
              fontWeight: 500,
              color: COLOR.stamp,
            }}
          >
            Rehberi
          </em>
        </div>

        {/* Alt çizgi animasyonu */}
        <div
          style={{
            width: 960 * lineProgress,
            height: 2,
            background: COLOR.ink,
            opacity: 0.55,
            transition: "none",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
