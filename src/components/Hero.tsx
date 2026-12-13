import Image from "next/image";
import type { CSSProperties } from "react";

import { NAME_GLYPHS, NAME_VIEWBOX } from "@/components/namePaths";

// All film scans are 2048×1358 (landscape) or 1358×2048 (portrait).
const L = { width: 2048, height: 1358 };
const P = { width: 1358, height: 2048 };
const photo = (file: string, dims: { width: number; height: number }) => ({ src: `/images/${file}`, ...dims });

const mountains = photo("25310007-min.jpg", L);
const snowValley = photo("25310012-min.JPG", L);
const snowPortrait = photo("25310005-min.JPG", L);
const river = photo("33760013-min.JPG", L);
const streetCorner = photo("39440002-min.jpg", P);
const nycStreet = photo("39440004-min.jpg", P);
const sidewalk = photo("39440006-min.jpg", P);
const dakota = photo("39440007-min.jpg", L);
const foodCart = photo("39440008-min.jpg", L);
const fiat = photo("39440013-min.jpg", L);
const amalfi = photo("39440014-min.jpg", L);
const seaside = photo("39440021-min.jpg", L);

/**
 * One scattered print. Positions are percentages of the hero; sizes are in
 * "u", where 1u = min(1vw, 1.6vh), so the arrangement keeps its proportions
 * on both wide-short laptops and taller screens. `m*` values are the phone and
 * tablet layout (below lg); prints without them are hidden there.
 */
type Print = {
  src: { src: string; width: number; height: number };
  top: number;
  left: number;
  size: number;
  rotate: number;
  mTop?: number;
  mLeft?: number;
  mSize?: number; // vw
};

const prints: Print[] = [
  // Top
  { src: mountains,    top: 13, left: -1, size: 19, rotate: -6, mTop: 12, mLeft: -6, mSize: 50 },
  { src: nycStreet,    top: 16, left: 17, size: 10, rotate: 5 },
  { src: dakota,       top: 11, left: 36, size: 13, rotate: -3, mTop: 21, mLeft: 36, mSize: 34 },
  { src: foodCart,     top: 12, left: 58, size: 16, rotate: 4 },
  { src: streetCorner, top: 10, left: 78, size: 12, rotate: -5, mTop: 10, mLeft: 70, mSize: 30 },
  // Sides (bleeding off the edges)
  { src: snowValley,   top: 43, left: -3, size: 18, rotate: 4 },
  { src: amalfi,       top: 40, left: 84, size: 18, rotate: -6 },
  // Bottom
  { src: sidewalk,     top: 64, left: 9,  size: 11, rotate: -7, mTop: 66, mLeft: 3,  mSize: 30 },
  { src: fiat,         top: 73, left: 21, size: 17, rotate: 3,  mTop: 76, mLeft: 30, mSize: 40 },
  { src: river,        top: 77, left: 42, size: 13, rotate: -4 },
  { src: seaside,      top: 69, left: 59, size: 15, rotate: 6,  mTop: 67, mLeft: 62, mSize: 42 },
  { src: snowPortrait, top: 66, left: 79, size: 19, rotate: -3 },
];

const unit = "min(1vw, 1.6vh)";

/**
 * How far the lg+ prints sit from the centre, relative to their listed
 * positions (1 = as listed). Each print's centre is scaled toward the middle
 * of the hero, so prints on all sides move in by the same proportion.
 */
const PULL = 0.9;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex h-[100svh] min-h-[560px] items-center justify-center overflow-hidden px-6"
    >
      {/* Scattered film prints */}
      {prints.map(({ src, top, left, size, rotate, mTop, mLeft, mSize }, i) => {
        const onPhone = mTop !== undefined;
        const w = `(${size} * ${unit})`;
        const h = `(${size * (src.height / src.width)} * ${unit})`;
        const style = {
          // Listed corner -> centre, scale toward 50%, -> back to corner.
          "--l": `calc(50% + (${left}% + ${w} / 2 - 50%) * ${PULL} - ${w} / 2)`,
          "--t": `calc(50% + (${top}% + ${h} / 2 - 50%) * ${PULL} - ${h} / 2)`,
          "--w": `calc${w}`,
          "--mt": `${mTop ?? top}%`,
          "--ml": `${mLeft ?? left}%`,
          "--mw": `${mSize ?? 0}vw`,
          "--r": `${rotate}deg`,
          animationDelay: `${150 + i * 60}ms`,
        } as CSSProperties;

        return (
          <div
            key={src.src}
            style={style}
            className={`${onPhone ? "block" : "hidden lg:block"} absolute z-0
              top-[var(--mt)] left-[var(--ml)] w-[var(--mw)]
              lg:top-[max(var(--t),92px)] lg:left-[var(--l)] lg:w-[var(--w)]
              rotate-[var(--r)] bg-[#fbf7f0] p-1 sm:p-1.5 rounded-[3px]
              shadow-[2px_4px_10px_rgba(0,0,0,0.35)]
              transition-transform duration-300 ease-out
              hover:z-20 hover:rotate-0 hover:scale-110
              animate-fade-in opacity-0 motion-reduce:animate-none motion-reduce:opacity-100`}
          >
            <Image
              src={src.src}
              width={src.width}
              height={src.height}
              alt=""
              sizes="(min-width: 1024px) 320px, 46vw"
              className="block h-auto w-full bg-stone-300"
            />
          </div>
        );
      })}

      {/* Name — the focal point */}
      <div className="relative z-10 text-center pointer-events-none">
        {/* Soft glow so the name stays legible over nearby prints */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 h-[170%] w-[150%] -translate-x-1/2 -translate-y-1/2
            bg-[radial-gradient(closest-side,rgba(255,228,196,0.95),rgba(255,228,196,0.6)_55%,transparent)]"
        />
        <h1 className="mb-4 leading-none" style={{ fontSize: "clamp(46px, min(6.6vw, 9.7vh), 6.25rem)" }}>
          <span className="sr-only">Shayne Lachapelle</span>
          {/* The name, drawn on letter by letter: each outline traces in, then fills with ink. */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${NAME_VIEWBOX.width} ${NAME_VIEWBOX.height}`}
            className="name-draw mx-auto block h-[2.1em] w-auto overflow-visible"
          >
            {NAME_GLYPHS.map(({ fill, strokes }, i) => (
              <g key={i} style={{ "--d": `${200 + i * 110}ms` } as CSSProperties}>
                <path className="name-ink" d={fill} />
                {strokes.map((d, j) => (
                  <path key={j} className="name-stroke" d={d} pathLength={1} />
                ))}
              </g>
            ))}
          </svg>
        </h1>
        <p
          className="text-stone-800 leading-relaxed
            animate-fade-up opacity-0 [animation-fill-mode:forwards] [animation-delay:1500ms]
            motion-reduce:animate-none motion-reduce:opacity-100"
          style={{ fontSize: "clamp(1rem, 1.3vw, 1.25rem)" }}
        >
          <span className="block">
            Software Developer Intern @ <a
              href="https://www.coveo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto font-semibold text-[brown] hover:opacity-80 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[brown]"
            >
              Coveo
            </a>
          </span>
          <span className="block">
            Computer Science @ <a
              href="https://www.mcgill.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto font-semibold text-[brown] hover:opacity-80 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[brown]"
            >
              McGill
            </a>
          </span>
        </p>
      </div>
    </section>
  );
}
