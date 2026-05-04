import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ClassifiedBar } from "./scenes/ClassifiedBar";
import { Title } from "./scenes/Title";
import { Subtitle } from "./scenes/Subtitle";
import { MapStations } from "./scenes/MapStations";
import { Meters } from "./scenes/Meters";
import { EndCard } from "./scenes/EndCard";
import { PaperBackground } from "./scenes/PaperBackground";
import { Vignette } from "./scenes/Vignette";

// =====================================================================
// Sahne zaman planı (30 fps · toplam 1080 frame ≈ 36 sn)
// 0-90       (0-3s)   ClassifiedBar — diyagonal şerit + nabız
// 60-330     (2-11s)  Title — "1914-1918" + "Cephe & Rehberi"
// 270-480    (9-16s)  Subtitle — saha tarihçisi tagline
// 420-810    (14-27s) MapStations — harita + 9 mühür stamp animasyonu
// 720-960    (24-32s) Meters — toplum / kaynak / gerilim
// 870-1080   (29-36s) EndCard — CTA
// =====================================================================

export const Intro: React.FC = () => {
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#c9b88f" }}>
      <PaperBackground />

      <Sequence from={0} durationInFrames={1080} layout="none">
        <ClassifiedBar />
      </Sequence>

      <Sequence from={60} durationInFrames={420} layout="none">
        <Title />
      </Sequence>

      <Sequence from={270} durationInFrames={240} layout="none">
        <Subtitle />
      </Sequence>

      <Sequence from={420} durationInFrames={420} layout="none">
        <MapStations />
      </Sequence>

      <Sequence from={720} durationInFrames={300} layout="none">
        <Meters />
      </Sequence>

      <Sequence from={870} durationInFrames={210} layout="none">
        <EndCard />
      </Sequence>

      <Vignette />
    </AbsoluteFill>
  );
};
