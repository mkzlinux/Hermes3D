import { Bird, Bush, Cloud, Elephant, Fish, Flower, Giraffe, Grass, Lion, Moon, Palm, Person, Pop, Rabbit, Sheep, Star, Sun, Text, Tree, VoiceBubble, Whale } from "./art";
import { bounce, C, clamp, ease, H, mix, T, useT, W, wave, waveFill } from "./lib";

/** Moments the picture and the sound effects share, in seconds. */
export const CUE = {
  light: 14.75, divide: 15.9, flood: 17.4, split: 18.75, land: 23.1, plants: 24.6,
  sun: 32.0, moon: 32.65, stars: 33.2, fish: 36.7, birds: 38.0, animals: 41.4, humans: 44.5, image: 45.9, good: 56.5,
};

const Heading = ({ day, verse, dark, at, x = W / 2 }: { day: string; verse: string; dark?: boolean; at: number; x?: number }) => {
  const color = dark ? "#f4efe2" : C.ink;
  return (
    <>
      <Text x={70} y={96} size={46} fill={color} anchor="start">{`Genesis ${verse}`}</Text>
      <Pop at={at} x={x} y={100}><Text x={0} y={22} size={104} fill={color}>{day}</Text></Pop>
    </>
  );
};

const DarkSea = () => {
  const t = useT();
  return (
    <>
      <rect x={-20} y={-20} width={W + 40} height={H + 40} fill={C.night} stroke="none" />
      <path d={waveFill(700, 16, 420, t * 1.1)} fill="#1f2434" stroke={C.nightLine} strokeWidth={6} />
      {[790, 880, 975].map((y, i) => (
        <path key={y} d={wave(y, 11, 300 + i * 60, t * (1.4 - i * 0.2) + i)} fill="none" stroke={C.nightLine} strokeWidth={5} strokeDasharray="170 90 60 130" opacity={0.65 - i * 0.12} />
      ))}
    </>
  );
};

export const Darkness = () => {
  const t = useT();
  const titleOut = ease(t, 5.2, 5.6);
  const globe = ease(t, 6.7, 8.2);
  const ripple = clamp((t - 4.1) / 1.4);
  return (
    <g>
      <DarkSea />
      {[0, 1, 2].map((i) => (
        <path key={i} d="M0 0 C120 -46 250 -38 306 4 C340 42 286 74 262 44 C250 18 290 8 312 22" transform={`translate(${((t * 95 + i * 760) % 2500) - 420} ${560 + i * 34 + 12 * Math.sin(t + i)}) scale(${0.9 - i * 0.12})`} fill="none" stroke="#dfe5f5" strokeWidth={5} opacity={0.55} />
      ))}
      <g opacity={1 - titleOut}>
        <Pop at={0.35} x={W / 2} y={350}><Text x={0} y={40} size={210} fill="#f7f1e1">Genesis 1</Text></Pop>
        {[0, 0.25, 0.5].map((d) => {
          const p = clamp(ripple * 1.5 - d);
          return p > 0 && <ellipse key={d} cx={W / 2} cy={350} rx={mix(420, 1050, p)} ry={mix(150, 520, p)} fill="none" stroke={C.sun} strokeWidth={6} opacity={(1 - p) * 0.8} />;
        })}
      </g>
      {globe > 0 && t < 13.2 && (
        <g transform={`translate(${W / 2} ${430})`} opacity={1 - ease(t, 11.7, 12.2)}>
          <circle r={210} fill="#30374d" stroke="#f0ead9" strokeWidth={7} pathLength={1} strokeDasharray={`${globe} 1`} transform="rotate(-90)" />
          <g fill="none" stroke="#f0ead9" strokeWidth={4} opacity={0.45 * globe}><ellipse rx={90} ry={208} /><path d="M-208 0 H208 M-180 -105 H180 M-180 105 H180" /></g>
          <Pop at={9.0} x={-480} y={0}><Text x={0} y={0} size={92} fill="#f7f1e1">empty</Text><path d="M110 -24 C150 -40 190 -36 232 -18 M206 -40 L234 -17 L202 -2" fill="none" stroke="#f7f1e1" /></Pop>
          <Pop at={10.5} x={480} y={0}><Text x={0} y={0} size={92} fill="#f7f1e1">dark</Text><path d="M-96 -24 C-140 -40 -190 -36 -232 -18 M-206 -40 L-234 -17 L-202 -2" fill="none" stroke="#f7f1e1" /></Pop>
        </g>
      )}
      {t > 5.6 && t < 11.7 && <Text x={70} y={96} size={46} fill="#f4efe2" anchor="start">Genesis 1:1–2</Text>}
      {t > 11.7 && <Heading day="Day 1" verse="1:3–5" at={11.95} dark />}
      <VoiceBubble at={12.95} x={W / 2} y={590} s={1.15} lines={["Let there be light!"]} />
    </g>
  );
};

export const Light = ({ id = "light" }: { id?: string }) => {
  const t = useT();
  const r = 1300 * ease(t, CUE.light, CUE.light + 0.75);
  const edge = mix(W + 200, 980, ease(t, CUE.divide, CUE.divide + 0.8));
  const boundary = `M${edge} -40 C${edge + 90} 250 ${edge - 90} 480 ${edge + 30} 760 C${edge + 80} 900 ${edge - 20} 1000 ${edge} ${H + 40}`;
  return (
    <g>
      <DarkSea />
      <clipPath id={`${id}-burst`}><circle cx={W / 2} cy={480} r={r} /></clipPath>
      <clipPath id={`${id}-day`}><path d={`${boundary} H-40 V-40Z`} /></clipPath>
      <g clipPath={`url(#${id}-burst)`}><g clipPath={`url(#${id}-day)`}>
        <rect x={-20} y={-20} width={W + 40} height={H + 40} fill="#fff6dc" stroke="none" />
        <g transform={`translate(${mix(960, 480, ease(t, CUE.divide, CUE.divide + 0.8))} 470) rotate(${t * 6})`}>
          {Array.from({ length: 18 }, (_, i) => <path key={i} d="M-30 -1700 L0 -180 L30 -1700Z" transform={`rotate(${i * 20}) scale(${i % 2 ? 1 : 2.4} 1)`} fill="#ffe7a3" stroke="none" opacity={0.75} />)}
          <circle r={190} fill="#fffdf4" stroke="none" />
        </g>
        <path d={waveFill(700, 16, 420, t * 1.1)} fill={C.sea} />
        {[790, 880, 975].map((y, i) => <path key={y} d={wave(y, 11, 300 + i * 60, t * 1.3 + i)} fill="none" stroke={C.ink} strokeWidth={5} strokeDasharray="170 90 60 130" opacity={0.4} />)}
      </g></g>
      {t > CUE.divide && <path d={boundary} fill="none" stroke={C.ink} strokeWidth={7} />}
      {r > 0 && r < 1290 && <circle cx={W / 2} cy={480} r={r} fill="none" stroke={C.sun} strokeWidth={26} />}
      <Pop at={16.35} x={480} y={500}><Text x={0} y={0} size={130}>day</Text></Pop>
      <Pop at={16.6} x={1440} y={500}><Text x={0} y={0} size={130} fill="#f4efe2">night</Text></Pop>
      {r > 900 && <Heading day="Day 1" verse="1:3–5" at={15.3} x={480} />}
    </g>
  );
};

const PLANTS = [
  { x: 560, y: 742, s: 0.95, kind: "tree" }, { x: 1330, y: 728, s: 1.1, kind: "fruit" }, { x: 800, y: 700, s: 1.25, kind: "fruit" },
  { x: 1110, y: 704, s: 1.15, kind: "palm" }, { x: 690, y: 746, s: 0.8, kind: "bush" }, { x: 1240, y: 752, s: 0.8, kind: "bush" },
  { x: 960, y: 760, s: 0.9, kind: "flower" }, { x: 890, y: 778, s: 0.7, kind: "flowerB" }, { x: 1040, y: 786, s: 0.75, kind: "flowerB" },
  { x: 1430, y: 790, s: 0.8, kind: "flower" }, { x: 480, y: 800, s: 0.75, kind: "flowerB" }, { x: 760, y: 800, s: 1, kind: "grass" }, { x: 1160, y: 800, s: 1, kind: "grass" },
] as const;

const Plant = ({ kind }: { kind: (typeof PLANTS)[number]["kind"] }) => {
  const o = { x: 0, y: 0 };
  if (kind === "palm") return <Palm {...o} />;
  if (kind === "bush") return <Bush {...o} />;
  if (kind === "grass") return <Grass {...o} />;
  if (kind === "flower") return <Flower {...o} />;
  if (kind === "flowerB") return <Flower {...o} color="#b9a3cf" />;
  return <Tree {...o} fruit={kind === "fruit"} />;
};

/** Day 2 and day 3 share one continuous picture. `flood` is the water covering day 1. */
export const SkySeaLand = () => {
  const t = useT();
  const rise = ease(t, CUE.flood, CUE.flood + 0.8);
  const split = ease(t, CUE.split, CUE.split + 1.1);
  const day3 = ease(t, 21.6, 22.3);
  const seaY = split > 0 ? mix(520, 790, split) : mix(H + 60, -80, rise);
  const aboveY = mix(520, 235, split) - 330 * day3;
  const land = mix(620, 0, ease(t, CUE.land, CUE.land + 1.2));
  const shake = t > CUE.land && t < CUE.land + 1.1 ? 5 * Math.sin(t * 70) : 0;
  return (
    <g transform={`translate(${shake} 0)`}>
      {split > 0 && (
        <>
          <rect x={-20} y={-20} width={W + 40} height={H + 40} fill={C.sky} stroke="none" />
          <path d={waveFill(aboveY, 14, 380, -t * 1.2, -60)} fill={C.sea} />
          {[150, 520, 900, 1290, 1700].map((x, i) => (
            <Pop key={x} at={19.7 + i * 0.09} x={x + 14 * Math.sin(t * 0.8 + i)} y={mix(aboveY + 22, 290 + (i % 2) * 75, day3)} s={i % 2 ? 1.25 : 1.5}><Cloud x={0} y={0} /></Pop>
          ))}
          {t < 20.6 && Array.from({ length: 14 }, (_, i) => {
            const fall = clamp((t - CUE.split - 0.35 - (i % 5) * 0.09) / 0.9);
            return fall > 0 && fall < 1 && <path key={i} d="M0 -20 C14 0 12 14 0 14 C-12 14 -14 0 0 -20Z" transform={`translate(${90 + i * 134} ${mix(aboveY + 30, seaY, fall * fall)})`} fill={C.sea} strokeWidth={4} />;
          })}
        </>
      )}
      {t > CUE.land - 0.1 && (
        <g transform={`translate(0 ${land})`}>
          <path d="M250 900 C330 780 470 750 640 738 C780 690 1100 676 1240 728 C1420 748 1590 790 1680 900 L1720 1120 H200Z" fill={C.ground} />
          <path d="M520 800 q30 -12 60 0 M1290 812 q30 -12 60 0 M900 822 q26 -10 52 0" fill="none" strokeWidth={4} opacity={0.5} />
          {PLANTS.map((p, i) => <Pop key={i} at={CUE.plants + i * 0.1} x={p.x} y={p.y} s={p.s}><Plant kind={p.kind} /></Pop>)}
        </g>
      )}
      <path d={waveFill(seaY + (t > CUE.land ? 50 : 0) * ease(t, CUE.land, CUE.land + 1), 15, 420, t * 1.5)} fill={C.sea} />
      {[90, 170, 245].map((d, i) => <path key={d} d={wave(Math.max(seaY, 0) + 40 + d, 11, 320 + i * 50, t * 1.7 + i)} fill="none" strokeWidth={5} strokeDasharray="150 100 70 140" opacity={0.35 * split} />)}
      {split === 0 && [200, 420, 640, 860].map((d, i) => <path key={d} d={wave(seaY + d, 14, 360, t * 2 + i)} fill="none" strokeWidth={5} strokeDasharray="150 100 70 140" opacity={0.35} />)}
      {t < 18.15 ? null : t < 22 ? <Heading day="Day 2" verse="1:6–8" at={18.15} /> : <Heading day="Day 3" verse="1:9–13" at={22.25} />}
      <Pop at={20.2} x={W / 2} y={490} s={1 - ease(t, 21.5, 21.8)}><Text x={0} y={30} size={130}>sky</Text></Pop>
      <Pop at={20.45} x={W / 2} y={950} s={1 - ease(t, 21.5, 21.8)}><Text x={0} y={30} size={130}>sea</Text></Pop>
    </g>
  );
};

const STARS = [[1060, 250, 0.9], [1190, 130, 1.2], [1150, 470, 1.1], [1290, 300, 0.7], [1620, 170, 1.3], [1760, 330, 1], [1690, 520, 1.2], [1260, 590, 0.8], [1530, 610, 1], [1820, 130, 0.8], [1840, 610, 0.7], [1090, 640, 0.7]];

export const Lights = ({ id = "lights" }: { id?: string }) => {
  const t = useT();
  const ground = "M-40 900 C300 800 620 830 960 860 C1300 890 1600 800 1960 850 V1120 H-40Z";
  const night = "M980 -40 C1070 250 890 480 1010 760 C1060 900 960 1000 980 1120 H1980 V-40Z";
  return (
    <g>
      <rect x={-20} y={-20} width={W + 40} height={H + 40} fill="#fff6dc" stroke="none" />
      <path d={night} fill={C.night} />
      <path d={ground} fill={C.sage} />
      <clipPath id={`${id}-night`}><path d={night} /></clipPath>
      <path d={ground} fill="#4c5a5c" clipPath={`url(#${id}-night)`} />
      <Tree x={210} y={862} s={1} fruit /><Bush x={790} y={862} s={0.9} /><Palm x={1720} y={840} s={1} /><Bush x={1260} y={880} s={0.9} />
      <Pop at={CUE.sun} x={500} y={mix(620, 420, ease(t, CUE.sun, CUE.sun + 0.6))} s={1.35}><Sun x={0} y={0} /></Pop>
      <Pop at={CUE.moon} x={1440} y={mix(600, 390, ease(t, CUE.moon, CUE.moon + 0.6))} s={1.35}><Moon x={0} y={0} /></Pop>
      {STARS.map(([x, y, s], i) => <Star key={i} at={CUE.stars + i * 0.08} x={x} y={y} s={s * 1.25} />)}
      <Heading day="Day 4" verse="1:14–19" at={31.1} x={500} />
    </g>
  );
};

const FISH = [
  { y: 600, s: 0.95, v: 210, d: 0, c: C.coral }, { y: 700, s: 0.7, v: -170, d: 0.15, c: C.straw }, { y: 880, s: 1.05, v: 180, d: 0.3, c: "#b9a3cf" },
  { y: 650, s: 0.6, v: 240, d: 0.45, c: C.straw }, { y: 960, s: 0.75, v: -200, d: 0.2, c: C.coral }, { y: 560, s: 0.6, v: -150, d: 0.5, c: C.sage },
];

export const Creatures = () => {
  const t = useT();
  const since = t - CUE.fish;
  return (
    <g>
      <rect x={-20} y={-20} width={W + 40} height={H + 40} fill={C.paper} stroke="none" />
      <Cloud x={250} y={270} s={1.2} /><Cloud x={1640} y={210} s={1.4} />
      {[0, 1, 2, 3, 4].map((i) => {
        const p = (t - CUE.birds - i * 0.2) * 850 - 130;
        return p > -130 && <Bird key={i} x={p - (i % 2) * 40} y={250 + (i % 3) * 78 + 16 * Math.sin(t * 3 + i)} s={0.95 + (i % 2) * 0.35} color={i % 2 ? C.coral : C.seaDeep} />;
      })}
      <path d={waveFill(450, 16, 420, t * 1.5)} fill={C.sea} />
      <path d={`M-40 1010 C300 950 620 1040 960 1000 C1300 960 1600 1040 1960 990 V1120 H-40Z`} fill={C.ground} />
      {[130, 230, 1500, 1610, 1790].map((x, i) => { const b = 22 * Math.sin(t * 2 + i); return <path key={x} d={`M${x} 1020 C${x - 30} 960 ${x + 36} 930 ${x + b} ${840 - (i % 2) * 50}`} fill="none" stroke="#7d9468" strokeWidth={16} />; })}
      {since > 0 && <Whale x={mix(-320, 1020, ease(t, CUE.fish, CUE.fish + 2.6)) + since * 14} y={770 + 14 * Math.sin(t * 1.6)} s={1.25} />}
      {FISH.map((f, i) => {
        const p = since - f.d;
        return p > 0 && <Fish key={i} flip={f.v < 0} x={f.v > 0 ? -120 + 900 * ease(p, 0, 1.4) * (0.5 + (i % 3) * 0.55) + p * f.v * 0.4 : W + 120 - 900 * ease(p, 0, 1.4) * (0.35 + (i % 3) * 0.22) + p * f.v * 0.4} y={f.y + 10 * Math.sin(t * 2.4 + i)} s={f.s} color={f.c} />;
      })}
      {since > 0 && Array.from({ length: 16 }, (_, i) => { const p = (since * 0.42 + i * 0.137) % 1; return <circle key={i} cx={120 + i * 113 + 12 * Math.sin(t * 4 + i)} cy={mix(1000, 480, p)} r={7 + (i % 4) * 4} fill={C.sky} strokeWidth={4} opacity={0.8 * Math.min(1, since * 2)} />; })}
      <Heading day="Day 5" verse="1:20–23" at={35.9} />
    </g>
  );
};

/** Day 6; `finale` adds everything made on the earlier days around it. */
export const Land = ({ finale }: { finale?: boolean }) => {
  const t = useT();
  const people = finale ? 0 : CUE.humans;
  const glow = finale ? 1 : ease(t, CUE.image, CUE.image + 0.7);
  const a = finale ? -1 : CUE.animals;
  return (
    <g>
      <rect x={-20} y={-20} width={W + 40} height={H + 40} fill={finale ? "#fdf3df" : C.paper} stroke="none" />
      <path d="M-40 780 C200 600 420 640 640 760 C900 610 1240 600 1420 750 C1600 640 1800 640 1960 740 V1120 H-40Z" fill="#dde3c8" opacity={0.9} strokeWidth={4} />
      <Cloud x={420} y={250} s={1.2} /><Cloud x={1420} y={220} s={1.1} />
      {finale && <><Sun x={220} y={300} s={0.85} /><Moon x={1730} y={230} s={0.8} /><Star at={0} x={1600} y={130} s={0.9} /><Star at={0} x={1850} y={330} s={0.8} /><Star at={0} x={1590} y={330} s={0.7} /></>}
      {glow > 0 && <g transform={`translate(960 600) rotate(${t * 5}) scale(${glow})`}>
        {Array.from({ length: 16 }, (_, i) => <path key={i} d="M-22 -400 L0 0 L22 -400Z" transform={`rotate(${i * 22.5}) scale(1.6 1)`} fill="#ffe7a3" stroke="none" opacity={0.7} />)}
        <circle r={250} fill={C.warm} stroke="none" />
      </g>}
      <path d="M-40 800 C400 750 700 790 960 780 C1300 770 1600 800 1960 770 V1120 H-40Z" fill={C.ground} />
      <Tree x={90} y={815} s={1.35} fruit /><Tree x={1840} y={810} s={1.35} /><Bush x={690} y={800} s={0.7} /><Grass x={620} y={900} /><Grass x={1330} y={930} /><Grass x={860} y={finale ? 940 : 960} />
      <Flower x={740} y={finale ? 935 : 960} s={0.8} /><Flower x={1230} y={890} s={0.8} color="#b9a3cf" />
      <Pop at={a} x={390} y={860} s={1.15}><Elephant x={0} y={0} /></Pop>
      <Pop at={a + 0.22} x={1570} y={850} s={1.2} flip><Giraffe x={0} y={0} /></Pop>
      <Pop at={a + 0.44} x={1340} y={880} s={1.05} flip><Lion x={0} y={0} /></Pop>
      <Pop at={a + 0.62} x={620} y={finale ? 945 : 1000} s={1.05}><Sheep x={0} y={0} /></Pop>
      <Pop at={a + 0.76} x={1200} y={finale ? 945 : 1000} s={1.1} flip><Rabbit x={0} y={0} /></Pop>
      <Pop at={people} x={870} y={900} s={0.98}><Person x={0} y={0} waveAt={finale ? 54.4 : 46.6} /></Pop>
      <Pop at={people + 0.5} x={1050} y={900} s={0.92} flip><Person x={0} y={0} hair waveAt={finale ? 54.7 : 46.8} /></Pop>
      {finale && (
        <>
          {[0, 1, 2, 3].map((i) => <Bird key={i} x={(t - 53) * 230 + 120 - i * 210} y={400 + (i % 2) * 70 + 12 * Math.sin(t * 3 + i)} s={0.8} color={i % 2 ? C.coral : C.seaDeep} />)}
          {[0, 1].map((i) => { const p = clamp((t - 54.6 - i * 1.9) / 1.2); return p > 0 && p < 1 && <g key={i} transform={`translate(${mix(260, 520, p) + i * 960} ${1070 - 165 * Math.sin(p * Math.PI)}) rotate(${mix(-50, 50, p)})`}><Fish x={0} y={0} s={0.8} color={i ? C.straw : C.coral} /></g>; })}
          <path d={waveFill(965, 10, 380, t * 1.6)} fill={C.sea} />
        </>
      )}
      {!finale && <><Heading day="Day 6" verse="1:24–31" at={40.5} /><VoiceBubble at={CUE.image} x={960} y={392} s={0.92} size={54} lines={["Let us make humankind", "in our image"]} /></>}
    </g>
  );
};

export const Finale = () => {
  const t = useT();
  const zoom = mix(1.1, 1, ease(t, T.good.start - 0.5, 58));
  const burst = bounce(t, CUE.good);
  return (
    <g>
      <g transform={`translate(960 700) scale(${zoom}) translate(-960 -700)`}><Land finale /></g>
      <Text x={70} y={96} size={46} anchor="start">Genesis 1:31</Text>
      <g transform={`translate(960 250) scale(${burst}) rotate(-3)`}>
        <Text x={0} y={30} size={190} style={{ paintOrder: "stroke", stroke: "#fdf3df", strokeWidth: 26, strokeLinejoin: "round" }}>Very good!</Text>
        <path d="M-350 78 C-180 52 120 50 350 70" fill="none" stroke={C.coral} strokeWidth={12} pathLength={1} strokeDasharray={`${ease(t, CUE.good + 0.4, CUE.good + 0.9)} 1`} />
      </g>
    </g>
  );
};
