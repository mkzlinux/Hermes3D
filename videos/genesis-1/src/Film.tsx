import "@fontsource/patrick-hand/400.css";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { Pop, Text } from "./art";
import { bounce, C, clamp, ease, FPS, H, mix, TimeContext, useT, W } from "./lib";
import { Creatures, Darkness, Finale, Land, Light, Lights, SkySeaLand } from "./scenes";

const CARD = { w: 470, h: 264.4 };
const COLS = [330, 850, 1370];
const ROWS = [130, 660];
const cardRect = (i: number) => ({ x: COLS[i % 3], y: ROWS[Math.floor(i / 3)] });

/** Shows a scene at p=0 full screen and at p=1 inside chart card `slot`. */
const Framed = ({ slot, p, id, children }: { slot: number; p: number; id: string; children: ReactNode }) => {
  const card = cardRect(slot);
  const s = mix(1, CARD.w / W, p);
  return (
    <g transform={`translate(${card.x * p} ${card.y * p}) scale(${s})`}>
      <clipPath id={id}><rect width={W} height={H} rx={70 * p} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <rect width={W} height={H} rx={70 * p} fill="none" strokeWidth={26} opacity={clamp(p * 4)} />
    </g>
  );
};

const Freeze = ({ at, children }: { at: number; children: ReactNode }) => <TimeContext.Provider value={at}>{children}</TimeContext.Provider>;

const LABELS = ["1  light", "2  sky + sea", "3  land", "4  sun, moon, stars", "5  birds + fish", "6  animals + people"];

const Chart = ({ full }: { full: boolean }) => {
  const t = useT();
  const start = full ? 47.9 : 26.8;
  const thumbs = [
    <Freeze key="1" at={17.3}><Light id="thumb-light" /></Freeze>,
    <Freeze key="2" at={21.4}><SkySeaLand /></Freeze>,
    <Freeze key="3" at={26.4}><SkySeaLand /></Freeze>,
    <Freeze key="4" at={35}><Lights id="thumb-lights" /></Freeze>,
    <Freeze key="5" at={39.3}><Creatures /></Freeze>,
    <Freeze key="6" at={47.6}><Land /></Freeze>,
  ];
  const matches = [49.45, 50.65, 51.8];
  return (
    <g>
      <rect x={-20} y={-20} width={W + 40} height={H + 40} fill={C.paper} stroke="none" />
      <Pop at={start + 0.35} x={170} y={ROWS[0] + 130}><Text x={0} y={20} size={80}>Forming</Text></Pop>
      <Pop at={full ? start + 0.4 : 28.7} x={170} y={ROWS[1] + 130}><Text x={0} y={20} size={80}>Filling</Text></Pop>
      {LABELS.map((label, i) => {
        const { x, y } = cardRect(i);
        const at = full ? start + 0.1 + i * 0.05 : i < 3 ? start + 0.1 + (2 - i) * 0.22 : 28.8 + (i - 3) * 0.2;
        const hit = full && i % 3 < matches.length ? bounce(t, matches[i % 3]) * (1 - ease(t, matches[i % 3] + 0.35, matches[i % 3] + 0.8)) : 0;
        const landed = (full && i === 5) || (!full && i === 2);
        const zoom = 1 + hit * 0.05;
        return (
          <g key={label}>
            {(full || i < 3) && !landed && (
              <Pop at={at} x={x + CARD.w / 2} y={y + CARD.h / 2} s={zoom}>
                <g transform={`translate(${-CARD.w / 2} ${-CARD.h / 2}) translate(${-x} ${-y})`}><Framed slot={i} p={1} id={`card-${i}`}>{thumbs[i]}</Framed></g>
              </Pop>
            )}
            {!full && i > 2 && <Pop at={at} x={x + CARD.w / 2} y={y + CARD.h / 2}><rect x={-CARD.w / 2} y={-CARD.h / 2} width={CARD.w} height={CARD.h} rx={17} fill="#f6eee0" strokeDasharray="22 18" /><Text x={0} y={34} size={110} fill="#b9ad98">?</Text></Pop>}
            {(full || i < 3) && <Pop at={at + 0.2} x={x + CARD.w / 2} y={y + CARD.h + 58}><Text x={0} y={0} size={54}>{label}</Text></Pop>}
          </g>
        );
      })}
      {full && matches.map((at, i) => {
        const p = ease(t, at, at + 0.4);
        const x = COLS[i] + CARD.w / 2;
        return p > 0 && <g key={at} fill="none" stroke={C.coral} strokeWidth={13}><path d={`M${x} 482 V${mix(482, 625, p)}`} /><path d={`M${x - 30} 598 L${x} 632 L${x + 30} 598`} opacity={ease(t, at + 0.25, at + 0.4)} /></g>;
      })}
    </g>
  );
};

const Stage = () => {
  const t = useT();
  const pan = (from: number) => ease(t, from, from + 0.75);
  if (t < 14.75) return <Darkness />;
  if (t < 18.3) return <><Light />{t > 17.35 && <SkySeaLand />}</>;
  if (t < 26.45) return <SkySeaLand />;
  if (t < 30.4) return <><Chart full={false} /><Framed slot={2} p={ease(t, 26.45, 27.05)} id="into-3"><SkySeaLand /></Framed></>;
  if (t < 31.0) return <><Chart full={false} /><Framed slot={2} p={1} id="in-3"><Freeze at={26.4}><SkySeaLand /></Freeze></Framed><Framed slot={3} p={1 - ease(t, 30.4, 31)} id="into-4"><Lights /></Framed></>;
  if (t < 35.05) return <Lights />;
  if (t < 35.85) return <><g transform={`translate(0 ${-H * pan(35.05)})`}><Lights /></g><g transform={`translate(0 ${H * (1 - pan(35.05))})`}><Creatures /></g></>;
  if (t < 39.65) return <Creatures />;
  if (t < 40.45) return <><g transform={`translate(0 ${H * pan(39.65)})`}><Creatures /></g><g transform={`translate(0 ${-H * (1 - pan(39.65))})`}><Land /></g></>;
  if (t < 47.65) return <Land />;
  if (t < 53.0) return <><Chart full /><Framed slot={5} p={ease(t, 47.65, 48.25)} id="into-6"><Land /></Framed></>;
  if (t < 53.75) return <><Chart full /><Framed slot={5} p={1} id="in-6"><Freeze at={47.6}><Land /></Freeze></Framed><clipPath id="iris"><circle cx={W / 2} cy={H / 2} r={1130 * ease(t, 53, 53.7)} /></clipPath><g clipPath="url(#iris)"><Finale /></g></>;
  return <Finale />;
};

const CREDIT = "@tinomelchizedek";

/** Corner handle throughout, moving to a larger centred credit at the end. */
const Credit = () => {
  const t = useT();
  const corner = ease(t, 0.8, 1.3) * (1 - ease(t, 57.2, 57.5));
  const dark = t < 15.3;
  return (
    <>
      <g opacity={corner * 0.85}><Text x={70} y={1046} size={42} fill={dark ? "#f4efe2" : C.ink} anchor="start">{CREDIT}</Text></g>
      <Pop at={57.5} x={W / 2} y={1040}><Text x={0} y={8} size={76}>{CREDIT}</Text></Pop>
    </>
  );
};

export const Film = () => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Loading handwriting font"));
  useEffect(() => {
    document.fonts.load("60px 'Patrick Hand'").then(() => continueRender(handle)).catch(cancelRender);
  }, [handle]);
  const boil = Math.floor(frame / 6) % 4;
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <Audio src={staticFile("audio/voice.wav")} />
      <Audio src={staticFile("audio/effects.wav")} />
      <Audio src={staticFile("audio/music.wav")} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} stroke={C.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <filter id="hand" x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse">
          <feTurbulence type="fractalNoise" baseFrequency={0.014} numOctaves={2} seed={boil + 3} />
          <feDisplacementMap in="SourceGraphic" scale={7} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <g filter="url(#hand)"><TimeContext.Provider value={frame / FPS}><Stage /><Credit /></TimeContext.Provider></g>
        <rect width={W} height={H} fill={C.paper} stroke="none" opacity={ease(frame / FPS, 59.4, 59.95)} />
      </svg>
    </AbsoluteFill>
  );
};
