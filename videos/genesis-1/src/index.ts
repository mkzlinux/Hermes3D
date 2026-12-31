import { createElement } from "react";
import { Composition, registerRoot } from "remotion";
import { Film } from "./Film";
import { DURATION_S, FPS, H, W } from "./lib";

registerRoot(() =>
  createElement(Composition, { id: "Genesis1", component: Film, width: W, height: H, fps: FPS, durationInFrames: DURATION_S * FPS }),
);
