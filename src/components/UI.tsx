import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { resolveIvemHref } from '../utils/paths';

export function LinkButton({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <a href={resolveIvemHref(href)} className={`button ${light ? 'light' : ''}`}>
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}

/**
 * Traços sutis monocromáticos para cabeçalhos internos institucionais.
 */
export function KineticRibbons() {
  return (
    <div className="kinetic-ribbons" aria-hidden="true">
      <svg viewBox="0 0 900 760" fill="none" preserveAspectRatio="xMidYMid slice">
        <path
          d="M840 -60C680 95 760 290 560 420C360 550 220 520 40 770"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2"
        />
        <path
          d="M920 -10C750 145 815 335 610 468C405 600 265 575 95 815"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

/**
 * Divisor orgânico em camadas tonais suaves de transição entre seções.
 */
export function WaveDivider({
  bg = 'transparent',
  fill = '#ffffff',
  overlay = false,
  flip = false,
}: {
  bg?: string;
  fill?: string;
  accent?: string;
  overlay?: boolean;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`wave-divider ${overlay ? 'is-overlay' : ''} ${flip ? 'is-flipped' : ''}`}
      style={overlay ? undefined : { backgroundColor: bg }}
    >
      <svg className="wave-svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <g className="wave-layer-slow">
          <path
            d="M-100,56 C200,8 470,104 780,46 C1070,-8 1290,90 1540,26 L1540,122 L-100,122 Z"
            fill={fill}
            fillOpacity="0.22"
          />
        </g>
        <g className="wave-layer-mid">
          <path
            d="M-100,34 C230,104 540,6 860,60 C1140,108 1330,22 1540,64 L1540,122 L-100,122 Z"
            fill={fill}
            fillOpacity="0.46"
          />
        </g>
        <path
          d="M-100,78 C240,22 560,112 900,56 C1175,12 1355,82 1540,48 L1540,122 L-100,122 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function PageHero({
  title,
  intro,
  into = '#ffffff',
}: {
  title: string;
  intro: string;
  into?: string;
}) {
  return (
    <section className="page-hero">
      <KineticRibbons />
      <div className="shell relative z-10">
        <a
          className="eyebrow inline-block border-l-[3px] border-white/80 pl-3 text-white/85 hover:text-white"
          href={resolveIvemHref('/index.html')}
        >
          IVEM / INSTITUTO VIVER EM MOVIMENTO
        </a>
        <h1 className="display mt-5 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-white/90 md:text-lg">{intro}</p>
      </div>
      <WaveDivider overlay fill={into} />
    </section>
  );
}
