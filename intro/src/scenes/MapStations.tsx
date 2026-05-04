import React from "react";
import {
  useCurrentFrame,
  interpolate,
  AbsoluteFill,
  Img,
  staticFile,
  spring,
  useVideoConfig,
} from "remotion";
import { COLOR, FONT } from "../theme";

// game.js'teki istasyon koordinatları (canvas 960×600)
// burada kart 1500×940 olarak ölçeklenmiş — 1.5625× ve 1.5666× → ~×1.56
const SCALE = 1.56;
const STATIONS = [
  { id: "temmuz-krizi", x: 105, y: 135, label: "1914", title: "Saraybosna" },
  { id: "ittifaklar", x: 355, y: 170, label: "1914", title: "Boğazlar" },
  { id: "bati-cephesi", x: 60, y: 60, label: "1914-18", title: "Marne" },
  { id: "canakkale", x: 305, y: 200, label: "1915", title: "Çanakkale" },
  { id: "kafkas", x: 640, y: 175, label: "1914-18", title: "Erzurum" },
  { id: "topyekun", x: 490, y: 230, label: "1915-18", title: "Anadolu" },
  { id: "irak", x: 700, y: 380, label: "1916-18", title: "Bağdat" },
  { id: "ateskes", x: 245, y: 220, label: "1918+", title: "Mondros" },
  { id: "suveys", x: 400, y: 470, label: "1915-18", title: "Sina" },
];

// Her istasyon kart açılışından kaç frame sonra damgalanacak
const STAMP_DELAYS = [60, 80, 100, 130, 160, 195, 230, 260, 295];

export const MapStations: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Kart slide-in
  const cardOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const cardY = interpolate(frame, [0, 40], [60, 0], { extrapolateRight: "clamp" });

  // Harita içi yumuşak yakınlaştırma
  const mapZoom = interpolate(frame, [0, 360], [1, 1.04], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
      }}
    >
      <div
        style={{
          width: 1500,
          padding: 28,
          background: COLOR.panel,
          border: `1px solid ${COLOR.ink}`,
          boxShadow:
            "0 1px 0 rgba(255,250,235,0.5) inset, 0 -1px 0 rgba(60,40,20,0.08) inset, 0 24px 60px -10px rgba(40,25,10,0.45)",
          position: "relative",
        }}
      >
        {/* Köşe gönyeleri */}
        <Corner pos="tl" />
        <Corner pos="tr" />
        <Corner pos="bl" />
        <Corner pos="br" />

        {/* Üst künye */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "0 12px 14px",
            fontFamily: FONT.stencil,
            fontSize: 20,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: COLOR.inkMuted,
          }}
        >
          <span>Kuzey ↑ · Ölçek 1 : 4 200 000</span>
          <span style={{ color: COLOR.stamp }}>▣ ARŞİV — TASNİF · 1914</span>
        </div>

        {/* Harita çerçevesi */}
        <div
          style={{
            position: "relative",
            width: 1500 - 56,
            height: (1500 - 56) * (600 / 960),
            border: `1px solid ${COLOR.ink}`,
            overflow: "hidden",
            boxShadow: "0 0 36px rgba(40,25,10,0.45) inset",
          }}
        >
          <Img
            src={staticFile("wwi-map.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${mapZoom})`,
              transformOrigin: "center",
            }}
          />

          {/* Lat/long grid */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(232,222,195,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(232,222,195,0.05) 1px, transparent 1px)",
              backgroundSize: "120px 120px",
              mixBlendMode: "overlay",
              pointerEvents: "none",
            }}
          />

          {/* İstasyon mühürleri */}
          {STATIONS.map((s, i) => {
            const delay = STAMP_DELAYS[i];
            if (frame < delay) return null;
            const localFrame = frame - delay;
            const stampScale = spring({
              frame: localFrame,
              fps,
              config: { damping: 12, stiffness: 220, mass: 0.5 },
              from: 2.4,
              to: 1,
            });
            const stampOpacity = interpolate(localFrame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
            const ringScale = interpolate(localFrame, [0, 30], [0.6, 1.4], { extrapolateRight: "clamp" });
            const ringOpacity = interpolate(localFrame, [0, 30], [0.7, 0], { extrapolateRight: "clamp" });

            const px = s.x * SCALE;
            const py = s.y * SCALE;

            return (
              <React.Fragment key={s.id}>
                {/* Genişleyen halka */}
                <div
                  style={{
                    position: "absolute",
                    left: px - 30,
                    top: py - 30,
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    border: `3px solid ${COLOR.stamp}`,
                    transform: `scale(${ringScale})`,
                    opacity: ringOpacity,
                  }}
                />
                {/* Mühür yuvarlağı */}
                <div
                  style={{
                    position: "absolute",
                    left: px - 18,
                    top: py - 18,
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: COLOR.stamp,
                    border: `3px solid ${COLOR.paper}`,
                    boxShadow: `0 0 0 2px ${COLOR.ink}, 0 6px 14px -4px rgba(122,30,30,0.6)`,
                    transform: `scale(${stampScale})`,
                    opacity: stampOpacity,
                    display: "grid",
                    placeItems: "center",
                    color: COLOR.paper,
                    fontFamily: FONT.serif,
                    fontWeight: 900,
                    fontSize: 18,
                  }}
                >
                  !
                </div>
                {/* Tarih etiketi */}
                <div
                  style={{
                    position: "absolute",
                    left: px - 50,
                    top: py + 24,
                    width: 100,
                    height: 30,
                    background: "rgba(255,255,255,0.86)",
                    border: `1px solid rgba(32,37,34,0.18)`,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: FONT.stencil,
                    fontSize: 16,
                    color: COLOR.ink,
                    opacity: stampOpacity,
                    transform: `translateY(${(1 - stampOpacity) * 8}px)`,
                  }}
                >
                  {s.label}
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Alt etiket */}
        <div
          style={{
            paddingTop: 14,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT.stencil,
            fontSize: 18,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: COLOR.inkMuted,
          }}
        >
          <span>9 Durak · 4 Yıl · 1 Günlük</span>
          <span style={{ color: COLOR.stamp }}>Kayıt · Sıra No 1914</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Corner: React.FC<{ pos: "tl" | "tr" | "bl" | "br" }> = ({ pos }) => {
  const base: React.CSSProperties = {
    position: "absolute",
    width: 28,
    height: 28,
    borderColor: COLOR.ink,
    borderStyle: "solid",
    borderWidth: 0,
    pointerEvents: "none",
  };
  if (pos === "tl") return <div style={{ ...base, top: 8, left: 8, borderTopWidth: 3, borderLeftWidth: 3 }} />;
  if (pos === "tr") return <div style={{ ...base, top: 8, right: 8, borderTopWidth: 3, borderRightWidth: 3 }} />;
  if (pos === "bl") return <div style={{ ...base, bottom: 8, left: 8, borderBottomWidth: 3, borderLeftWidth: 3 }} />;
  return <div style={{ ...base, bottom: 8, right: 8, borderBottomWidth: 3, borderRightWidth: 3 }} />;
};
