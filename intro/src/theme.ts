// =============================================================
// Cephe Rehberi · Intro · Tema
// Oyun ile birebir uyumlu palet ve tipografi
// =============================================================

import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadEBGaramond } from "@remotion/google-fonts/EBGaramond";
import { loadFont as loadSpecialElite } from "@remotion/google-fonts/SpecialElite";

const { fontFamily: fraunces } = loadFraunces();
const { fontFamily: garamond } = loadEBGaramond();
const { fontFamily: stencil } = loadSpecialElite();

export const FONT = {
  serif: fraunces,
  body: garamond,
  stencil,
};

export const COLOR = {
  ink: "#1a140d",
  inkSoft: "#2a221a",
  inkMuted: "#5b4f40",
  inkFaint: "#8a7a63",
  paper: "#e8dec3",
  paperWarm: "#ddcfae",
  paperDeep: "#c9b88f",
  panel: "#f0e6cb",
  stamp: "#7a1e1e",
  stampDark: "#4f0e0e",
  olive: "#3a4630",
  oliveLight: "#586e48",
  brass: "#8a6a32",
  brassLight: "#b08a4a",
  teal: "#2f5a5e",
};

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const INTRO_DURATION_FRAMES = 1080; // 36 saniye
