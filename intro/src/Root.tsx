import { Composition } from "remotion";
import { Intro } from "./Intro";
import { FPS, INTRO_DURATION_FRAMES, WIDTH, HEIGHT } from "./theme";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Intro"
        component={Intro}
        durationInFrames={INTRO_DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
