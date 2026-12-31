import type { CSSProperties, ReactNode } from "react";
import { bounce, C, ease, useT } from "./lib";

type At = { x: number; y: number; s?: number; flip?: boolean };
const place = ({ x, y, s = 1, flip }: At) => `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`;

export const Pop = ({ at, x, y, s = 1, flip, children }: At & { at: number; children: ReactNode }) => {
  const p = bounce(useT(), at);
  return p <= 0 ? null : <g transform={place({ x, y, s: s * p, flip })}>{children}</g>;
};

export const Text = ({ x, y, size = 60, fill = C.ink, anchor = "middle", children, style }: {
  x: number; y: number; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; children: ReactNode; style?: CSSProperties;
}) => (
  <text x={x} y={y} fontSize={size} fill={fill} stroke="none" textAnchor={anchor} fontFamily="Patrick Hand" style={style}>{children}</text>
);

/** Speech cloud with no visible speaker: its tail points up, out of frame. */
export const VoiceBubble = ({ at, x, y, lines, s = 1, size = 68 }: At & { at: number; lines: string[]; size?: number }) => {
  const h = 60 + lines.length * 74;
  return (
    <Pop at={at} x={x} y={y} s={s}>
      <path d={`M-250 0 C-345 ${-h * 0.1} -335 ${-h * 0.62} -245 ${-h * 0.58} C-235 ${-h * 1.02} -120 ${-h * 1.08} -75 ${-h * 0.95} L-20 ${-h - 62} L35 ${-h * 0.98} C120 ${-h * 1.12} 235 ${-h * 1.02} 245 ${-h * 0.6} C340 ${-h * 0.62} 345 ${-h * 0.08} 250 0 C180 45 90 35 30 14 C-60 48 -180 45 -250 0Z`} fill={C.white} />
      {lines.map((line, i) => (
        <Text key={line} x={0} y={-h / 2 + 24 + (i - (lines.length - 1) / 2) * size * 1.05} size={size}>{line}</Text>
      ))}
    </Pop>
  );
};

export const Sun = ({ x, y, s = 1 }: At) => {
  const t = useT();
  return (
    <g transform={place({ x, y, s })}>
      <g transform={`rotate(${t * 14})`}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} y1={-128} x2={0} y2={i % 2 ? -158 : -180} transform={`rotate(${i * 30})`} stroke={C.straw} strokeWidth={11} />
        ))}
      </g>
      <circle r={100} fill={C.sun} />
      <path d="M-62 -38 Q-40 -72 -4 -76" fill="none" stroke={C.white} strokeWidth={9} />
    </g>
  );
};

export const Moon = ({ x, y, s = 1 }: At) => (
  <g transform={place({ x, y, s })}>
    <path d="M30 -92 A95 95 0 1 0 82 52 A78 78 0 0 1 30 -92Z" fill="#f4efdc" />
    <circle cx={-42} cy={18} r={13} fill="#ddd6bd" stroke="none" /><circle cx={-12} cy={58} r={9} fill="#ddd6bd" stroke="none" />
    <circle cx={-32} cy={-32} r={8} fill="#ddd6bd" stroke="none" />
  </g>
);

export const Star = ({ x, y, s = 1, at }: At & { at: number }) => {
  const t = useT();
  return (
    <Pop at={at} x={x} y={y} s={s * (1 + 0.14 * Math.sin(t * 4 + x))}>
      <path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z" fill={C.sun} stroke="none" />
    </Pop>
  );
};

export const Cloud = ({ x, y, s = 1, fill = C.white }: At & { fill?: string }) => (
  <path transform={place({ x, y, s })} d="M-110 30 C-155 22 -140 -28 -96 -22 C-88 -68 -26 -78 -6 -42 C28 -72 82 -48 76 -14 C122 -22 134 26 96 30Z" fill={fill} />
);

const sway = (t: number, seed: number) => 1.6 * Math.sin(t * 1.7 + seed);

export const Tree = (p: At & { fruit?: boolean }) => (
  <g transform={place(p)}>
    <path d="M-15 0 C-9 -50 -12 -90 -14 -130 L14 -130 C11 -90 10 -45 20 0Z" fill={C.trunk} />
    <g transform={`rotate(${sway(useT(), p.x)} 0 -110)`}>
      <path d="M-70 -112 C-128 -118 -122 -186 -78 -194 C-84 -254 -14 -282 14 -246 C58 -272 108 -232 90 -190 C132 -170 116 -108 66 -112 C38 -92 -34 -90 -70 -112Z" fill={C.sage} />
      <path d="M-50 -170 q14 -14 28 0 M10 -205 q14 -14 28 0 M22 -145 q14 -14 28 0" fill="none" strokeWidth={4} />
      {p.fruit && [[-62, -146], [-18, -218], [2, -140], [60, -178]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={11} fill={C.coral} strokeWidth={4} />)}
    </g>
  </g>
);

export const Palm = (p: At) => (
  <g transform={place(p)}>
    <path d="M-12 0 C-8 -70 6 -130 28 -182 L44 -174 C26 -120 14 -60 16 0Z" fill={C.trunk} />
    <g transform={`rotate(${sway(useT(), p.x)} 36 -180)`} fill={C.leaf}>
      <path d="M36 -180 C-10 -222 -60 -210 -78 -160 C-40 -186 0 -182 36 -180Z" /><path d="M36 -180 C76 -226 130 -210 146 -160 C110 -184 72 -184 36 -180Z" />
      <path d="M36 -180 C14 -240 -30 -258 -66 -236 C-24 -230 10 -206 36 -180Z" /><path d="M36 -180 C60 -240 104 -256 136 -232 C96 -228 62 -206 36 -180Z" />
    </g>
  </g>
);

export const Bush = (p: At) => <path transform={place(p)} d="M-82 0 C-112 -34 -76 -70 -46 -56 C-32 -94 22 -94 36 -60 C72 -74 106 -34 80 0Z" fill={C.leaf} />;

export const Flower = (p: At & { color?: string }) => (
  <g transform={place(p)}>
    <g transform={`rotate(${2.5 * sway(useT(), p.x)})`}>
      <path d="M0 0 Q4 -34 0 -66 M1 -26 q20 -20 28 -6 q-12 12 -28 6" fill={C.leaf} strokeWidth={5} />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-86} rx={10} ry={15} transform={`rotate(${a} 0 -70)`} fill={p.color ?? C.coral} strokeWidth={4} />)}
      <circle cx={0} cy={-70} r={8} fill={C.sun} strokeWidth={4} />
    </g>
  </g>
);

export const Grass = (p: At) => <path transform={place(p)} d="M-22 0 L-30 -26 M-6 0 L-6 -36 M10 0 L22 -28" fill="none" strokeWidth={5} />;

export const Fish = (p: At & { color?: string }) => {
  const tail = 13 * Math.sin(useT() * 11 + p.y);
  return (
    <g transform={place(p)}>
      <path d={`M-58 0 L-108 ${-34 + tail} Q-90 0 -108 ${34 + tail}Z`} fill={p.color ?? C.coral} />
      <path d="M-66 0 C-30 -54 46 -50 80 0 C46 50 -30 54 -66 0Z" fill={p.color ?? C.coral} />
      <path d="M22 -32 Q4 0 22 32 M-24 -8 q12 8 0 18 M-2 -10 q12 10 0 20" fill="none" strokeWidth={4} />
      <circle cx={48} cy={-9} r={6} fill={C.ink} stroke="none" />
    </g>
  );
};

export const Whale = (p: At) => {
  const t = useT();
  return (
    <g transform={place(p)}>
      <path d={`M-215 -6 C-260 ${-20 + 12 * Math.sin(t * 3)} -290 -62 -300 -92 C-270 -96 -246 -84 -236 -62 C-226 -92 -206 -104 -178 -104 C-180 -66 -190 -30 -200 0Z`} fill="#7f9db4" />
      <path d="M-222 0 C-140 -34 -90 -120 50 -122 C172 -122 236 -54 232 22 C226 92 130 122 20 114 C-100 106 -170 60 -222 0Z" fill="#7f9db4" />
      <path d="M230 30 C218 94 130 122 20 114 C-50 108 -100 90 -142 60 C-20 92 130 80 230 30Z" fill="#dfe9ee" />
      <path d="M20 88 v22 M58 88 v24 M96 82 v24 M134 72 v24" strokeWidth={4} />
      <path d={`M-10 62 C-34 ${120 + 12 * Math.sin(t * 3)} -84 138 -108 134 C-96 100 -70 72 -48 56Z`} fill="#7f9db4" />
      <circle cx={150} cy={4} r={8} fill={C.ink} stroke="none" /><path d="M180 38 Q196 34 206 20" fill="none" />
    </g>
  );
};

export const Bird = (p: At & { color?: string }) => {
  const flap = Math.sin(useT() * 10 + p.x * 0.01);
  return (
    <g transform={place(p)}>
      <path d="M-46 4 L-84 -8 L-78 16Z" fill={p.color ?? C.seaDeep} />
      <path d="M-52 6 C-30 -24 22 -30 44 -12 C52 10 20 32 -10 28 C-30 26 -44 18 -52 6Z" fill={p.color ?? C.seaDeep} />
      <path d="M46 -8 L70 0 L44 6Z" fill={C.straw} strokeWidth={4} />
      <circle cx={30} cy={-8} r={4.5} fill={C.ink} stroke="none" />
      <path d={`M-22 0 C-36 ${-58 * flap} -18 ${-86 * flap} 0 ${-92 * flap} C10 ${-54 * flap} 14 ${-26 * flap} 10 0Z`} fill={C.white} />
    </g>
  );
};

export const Sheep = (p: At) => (
  <g transform={place(p)}>
    <path d="M-34 -30 V0 M-14 -26 V0 M22 -26 V0 M42 -30 V0" />
    <path d="M-62 -48 C-88 -68 -66 -104 -42 -98 C-34 -128 6 -128 16 -106 C44 -124 74 -98 62 -76 C84 -56 62 -24 38 -34 C22 -16 -14 -16 -26 -30 C-48 -20 -70 -30 -62 -48Z" fill={C.white} />
    <path d="M58 -96 C78 -112 108 -100 106 -76 C104 -54 82 -46 66 -56 C52 -66 50 -86 58 -96Z" fill="#6b6760" />
    <circle cx={86} cy={-82} r={4.5} fill={C.white} stroke="none" /><path d="M62 -92 L42 -84 L56 -74Z" fill="#6b6760" strokeWidth={4} />
  </g>
);

export const Elephant = (p: At) => {
  const swing = 8 * Math.sin(useT() * 2.2);
  return (
    <g transform={place(p)}>
      <path d="M-136 -128 q-26 30 -20 62" fill="none" />
      <path d="M-128 0 V-120 C-132 -210 -40 -226 30 -214 L70 -100 L64 0 H18 V-66 Q-24 -50 -78 -66 V0Z" fill={C.grey} />
      <path d={`M40 -206 C70 -262 172 -250 176 -170 C182 -120 188 -84 ${194 + swing} -44 C${198 + swing} -24 ${222 + swing} -26 ${224 + swing} -46 M176 -170`} fill="none" strokeWidth={46} stroke={C.ink} />
      <path d={`M40 -206 C70 -262 172 -250 176 -170 C182 -120 188 -84 ${194 + swing} -44 C${198 + swing} -24 ${222 + swing} -26 ${224 + swing} -46`} fill="none" strokeWidth={34} stroke={C.grey} />
      <circle cx={112} cy={-186} r={62} fill={C.grey} />
      <path d="M150 -148 Q168 -118 198 -122 Q180 -138 172 -160Z" fill={C.white} strokeWidth={5} />
      <path d="M84 -226 C22 -250 -4 -190 22 -142 C46 -116 82 -134 90 -166Z" fill="#b1b5bc" />
      <circle cx={132} cy={-198} r={6} fill={C.ink} stroke="none" />
    </g>
  );
};

export const Giraffe = (p: At) => {
  const nod = 1.6 * Math.sin(useT() * 1.8);
  return (
    <g transform={place(p)}>
      <path d="M-88 -150 q-22 26 -16 56" fill="none" />
      <path d="M-84 0 L-88 -136 C-84 -176 -20 -178 40 -170 L56 -110 L52 0 H28 L22 -96 H-46 L-58 0Z" fill={C.straw} />
      <g transform={`rotate(${nod} 30 -150)`}>
        <path d="M4 -160 L58 -370 L100 -366 L58 -124Z" fill={C.straw} />
        <path d="M64 -392 L58 -424 M84 -394 L86 -426" /><circle cx={58} cy={-428} r={7} fill={C.trunk} /><circle cx={86} cy={-430} r={7} fill={C.trunk} />
        <path d="M50 -378 C56 -408 100 -406 116 -384 L156 -368 C166 -346 142 -334 120 -340 C88 -334 50 -344 50 -378Z" fill={C.straw} />
        <circle cx={94} cy={-378} r={5} fill={C.ink} stroke="none" />
        <g fill={C.trunk} stroke="none"><circle cx={66} cy={-318} r={11} /><circle cx={58} cy={-264} r={13} /><circle cx={42} cy={-212} r={14} /></g>
      </g>
      <g fill={C.trunk} stroke="none"><circle cx={-58} cy={-142} r={14} /><circle cx={-16} cy={-146} r={15} /><circle cx={-34} cy={-114} r={10} /><circle cx={22} cy={-118} r={12} /></g>
    </g>
  );
};

export const Lion = (p: At) => {
  const t = useT();
  return (
    <g transform={place(p)}>
      <path d={`M-92 -84 C-140 -90 -130 -140 ${-150 + 8 * Math.sin(t * 3)} -148`} fill="none" /><circle cx={-152 + 8 * Math.sin(t * 3)} cy={-150} r={13} fill={C.trunk} />
      <path d="M-92 0 L-96 -74 C-90 -118 -20 -116 44 -108 L50 0 H24 L18 -48 H-52 L-62 0Z" fill={C.straw} />
      <path d="M62 -188 C96 -200 132 -178 132 -148 C152 -118 132 -80 104 -76 C78 -52 36 -62 26 -90 C-4 -110 4 -152 28 -162 C30 -182 46 -192 62 -188Z" fill={C.trunk} />
      <circle cx={72} cy={-124} r={40} fill={C.straw} />
      <circle cx={60} cy={-132} r={5} fill={C.ink} stroke="none" /><circle cx={88} cy={-132} r={5} fill={C.ink} stroke="none" />
      <path d="M68 -118 h12 l-6 8Z M74 -110 q-10 14 -18 4 M74 -110 q10 14 18 4" fill={C.ink} strokeWidth={3.5} />
    </g>
  );
};

export const Rabbit = (p: At) => {
  const hop = Math.abs(Math.sin(useT() * 4)) * 14;
  return (
    <g transform={`${place(p)} translate(0 ${-hop})`}>
      <circle cx={-44} cy={-22} r={11} fill={C.white} />
      <path d="M-40 0 C-56 -46 -6 -62 20 -42 L30 0Z" fill="#dcc3a5" />
      <path d="M22 -74 C8 -112 18 -124 28 -118 C36 -108 36 -90 36 -76 M40 -76 C40 -112 54 -122 60 -112 C64 -98 56 -84 50 -72" fill="#dcc3a5" />
      <circle cx={36} cy={-56} r={24} fill="#dcc3a5" /><circle cx={44} cy={-60} r={4} fill={C.ink} stroke="none" />
    </g>
  );
};

/** Stick person in the round-headed style; `waveAt` raises the outer arm. */
export const Person = ({ waveAt, hair, ...p }: At & { waveAt: number; hair?: boolean }) => {
  const t = useT();
  const up = ease(t, waveAt, waveAt + 0.4);
  const wag = up * 14 * Math.sin(t * 9);
  const blink = t % 2.7 < 0.12 ? 0.15 : 1;
  return (
    <g transform={place(p)} strokeWidth={7} fill="none">
      <path d="M0 -150 L-34 -4 L-54 0 M0 -150 L34 -4 L54 0 M0 -290 V-150" />
      <path d="M0 -268 L50 -214 L84 -190" />
      <path d={`M0 -268 L${-56 - 8 * up} ${-206 - 46 * up} L${-72 + wag - 14 * up} ${-150 - 188 * up}`} />
      {hair && <path d="M-46 -390 C-86 -330 -74 -270 -62 -258 C-40 -262 -44 -300 -30 -312 L30 -312 C44 -300 40 -262 62 -258 C74 -270 86 -330 46 -390Z" fill={C.trunk} />}
      <circle cx={0} cy={-346} r={57} fill={C.white} />
      {hair ? <path d="M-56 -350 C-54 -424 54 -424 56 -350 C30 -360 8 -376 -4 -392 C-14 -372 -34 -358 -56 -350Z" fill={C.trunk} />
        : <path d="M-52 -368 C-46 -418 44 -424 52 -368 C30 -388 14 -378 0 -390 C-16 -376 -34 -388 -52 -368Z" fill="#6b5a4a" />}
      <g fill={C.ink} stroke="none"><ellipse cx={-14} cy={-342} rx={6} ry={10 * blink} /><ellipse cx={22} cy={-342} rx={6} ry={10 * blink} /></g>
      <path d="M-14 -322 Q5 -300 24 -322" strokeWidth={6} />
    </g>
  );
};
