import React from "react";
import { useCurrentFrame, interpolate, AbsoluteFill, spring, useVideoConfig } from "remotion";
import { COLOR, FONT } from "../theme";

const METERS = [
  { name: "Toplum Morali", target: 64, danger: false },
  { name: "Kaynak Dengesi", target: 52, danger: false },
  { name: "Diplomatik Gerilim", target: 38, danger: true },
];

export const Meters: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const cardX = interpolate(frame, [0, 40], [120, 0], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [240, 300], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 1300,
          padding: 56,
          background: COLOR.panel,
          border: `1px solid ${COLOR.ink}`,
          boxShadow:
            "0 1px 0 rgba(255,250,235,0.5) inset, 0 24px 60px -10px rgba(40,25,10,0.45)",
          opacity: cardOpacity * fadeOut,
          transform: `translateX(${cardX}px)`,
          position: "relative",
        }}
      >
        {/* iç kesik çerçeve */}
        <div
          style={{
            position: "absolute",
            inset: 8,
            border: "1px dashed rgba(60,45,25,0.18)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 36,
            fontFamily: FONT.stencil,
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: COLOR.inkMuted,
          }}
        >
          <span
            style={{
              display: "inline-grid",
              placeItems: "center",
              width: 32,
              height: 32,
              background: COLOR.ink,
              color: COLOR.paper,
              fontSize: 16,
            }}
          >
            I
          </span>
          Toplumsal Göstergeler
          <span
            style={{
              flex: 1,
              height: 1,
              background: COLOR.ink,
              opacity: 0.3,
            }}
          />
        </div>

        <div style={{ display: "grid", gap: 32 }}>
          {METERS.map((m, i) => {
            const meterDelay = 30 + i * 22;
            const localFrame = Math.max(0, frame - meterDelay);
            const fillProgress = interpolate(localFrame, [0, 60], [0, 1], {
              extrapolateRight: "clamp",
            });
            const valueAnim = spring({
              frame: localFrame,
              fps,
              config: { damping: 18, stiffness: 80 },
            });
            const displayValue = Math.round(m.target * valueAnim);
            const fillWidth = m.target * fillProgress;

            return (
              <div key={m.name} style={{ display: "grid", gap: 14 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT.stencil,
                      fontSize: 22,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: COLOR.inkMuted,
                    }}
                  >
                    {m.name}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT.serif,
                      fontWeight: 900,
                      fontSize: 56,
                      color: COLOR.ink,
                      lineHeight: 1,
                    }}
                  >
                    {displayValue}
                  </span>
                </div>
                <div
                  style={{
                    position: "relative",
                    height: 20,
                    background: COLOR.paperDeep,
                    border: `1px solid ${COLOR.ink}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${fillWidth}%`,
                      height: "100%",
                      background: m.danger
                        ? `linear-gradient(90deg, ${COLOR.brass}, ${COLOR.stamp})`
                        : `linear-gradient(90deg, ${COLOR.brass}, ${COLOR.olive})`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage:
                        "repeating-linear-gradient(90deg, transparent 0, transparent 26px, rgba(60,45,25,0.25) 26px, rgba(60,45,25,0.25) 27px)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
