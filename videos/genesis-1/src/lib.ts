import { createContext, useContext } from "react";
import timeline from "./timeline.json";

export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const DURATION_S = 60;
export const T = timeline;

export const C = {
  ink: "#1d1d20", paper: "#fdf9f3", ground: "#ecd9bd", night: "#262b3d", nightLine: "#aeb9d6",
  sea: "#a9cbdb", seaDeep: "#86b0c6", sky: "#e4f0f5", sage: "#c0cba0", leaf: "#9db07c", trunk: "#b98f66",
  straw: "#eec277", sun: "#f7cf6b", coral: "#dd8a6b", grey: "#c3c6cc", white: "#ffffff", warm: "#fff1c9",
};

/** Seconds since the start of the film; thumbnails override it to freeze a scene. */
export const TimeContext = createContext(0);
export const useT = () => useContext(TimeContext);

export const clamp = (x: number) => Math.min(1, Math.max(0, x));
/** Smooth 0..1 progress between two moments. */
export const ease = (t: number, from: number, to: number) => {
  const x = clamp((t - from) / (to - from));
  return x * x * x * (x * (x * 6 - 15) + 10);
};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** Springy 0..1 entrance with a small overshoot. */
export const bounce = (t: number, at: number) => {
  const x = t - at;
  return x <= 0 ? 0 : 1 - Math.exp(-7 * x) * Math.cos(11 * x);
};

export const wave = (y: number, amp: number, len: number, phase: number, from = -60, to = W + 60) => {
  const points: string[] = [];
  for (let x = from; x <= to; x += 20) {
    points.push(`${x},${(y + amp * Math.sin((x / len) * Math.PI * 2 + phase)).toFixed(1)}`);
  }
  return `M${points.join("L")}`;
};
/** Everything below (or above) a wavy line. */
export const waveFill = (y: number, amp: number, len: number, phase: number, edge = H + 60) =>
  `${wave(y, amp, len, phase)}L${W + 60},${edge}L-60,${edge}Z`;
