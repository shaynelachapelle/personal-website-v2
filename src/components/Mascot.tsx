"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Pixel-art red fox walking upright along the footer rule, a bindle over its shoulder.
// O = fur, W = cream (muzzle, tail tip) and white shirt, K = ear tips and nose,
// D = shoes and stick, T/S = striped tie, E = belt (S buckle), P = trousers, R = bundle, C = knot.
const BODY = [
  "........K..K....",
  ".......OO..OO...",
  ".......OOOOOO...",
  ".......OOOOOO...",
  ".......OOOOOOOK.",
  ".RRCDD..WWWWW...",
  ".RRR..DDDDDD....",
  ".RRR...WWTWWO...",
  ".WW....WWSWWW...",
  "..OOO..WWTWW....",
  "...OOO.WWSWW....",
  "....OOOEESEE....",
];

const FILL: Record<string, string> = {
  O: "#c8562a",
  W: "#fbf7f0",
  K: "#1c1917",
  D: "#44403c",
  R: "brown",
  C: "#fbf7f0",
  T: "#6b3f22",
  S: "#c8a27a",
  E: "#2b1d14",
  P: "#8a5a33",
};

const WIDTH = 48;
const HEIGHT = 45;
const SPEED = 22; // px per second

const toRects = (rows: string[]) =>
  rows.flatMap((row, y) => {
    const rects: { x: number; y: number; w: number; fill: string }[] = [];
    for (let x = 0; x < row.length; ) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (ch !== ".") rects.push({ x, y, w: end - x, fill: FILL[ch] });
      x = end;
    }
    return rects;
  });

const Pixels = ({ rows }: { rows: string[] }) =>
  toRects(rows).map(({ x, y, w, fill }) => (
    <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill} />
  ));

const LEGS_A = [
  "........P.P.....",
  ".......P...P....",
  "......KK...KK...",
];
const LEGS_B = [
  "........P.P.....",
  "........P.P.....",
  ".......KK.KK....",
];
const legRows = (rows: string[]) => [...Array(12).fill(""), ...rows];

export default function Mascot() {
  const track = useRef<HTMLDivElement>(null);
  const walker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const distance = Math.max(entry.contentRect.width - WIDTH, 0);
      walker.current?.style.setProperty("--walk-duration", `${(2 * distance) / SPEED}s`);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={track}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-6 bottom-full h-[45px]"
    >
      <div
        ref={walker}
        className="mascot pointer-events-auto absolute bottom-0 left-[calc(50%-24px)] w-[48px]"
        style={{ "--mascot-w": `${WIDTH}px` } as CSSProperties}
      >
        <svg viewBox="0 0 16 15" width={WIDTH} height={HEIGHT} shapeRendering="crispEdges" className="block">
          <Pixels rows={BODY} />
          <g className="mascot-eyes" fill={FILL.K}>
            <rect x={9} y={3} width={1} height={1} />
            <rect x={11} y={3} width={1} height={1} />
          </g>
          <g className="mascot-foot-a">
            <Pixels rows={legRows(LEGS_A)} />
          </g>
          <g className="mascot-foot-b">
            <Pixels rows={legRows(LEGS_B)} />
          </g>
          <g className="mascot-thumb">
            <rect x={12} y={9} width={2} height={1} fill={FILL.W} />
            <rect x={14} y={9} width={1} height={1} fill={FILL.O} />
            <rect x={14} y={8} width={1} height={1} fill={FILL.O} />
          </g>
        </svg>
      </div>
    </div>
  );
}
