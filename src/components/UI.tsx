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
      <ArrowUpRight size={19} />
    </a>
  );
}

/**
 * Fitas sinuosas de movimento inspiradas no emblema oficial do Instituto IVEM
 * e nas curvas da Corrida e Caminhada Rio Sem Parar.
 */
export function KineticRibbons() {
  return (
    <div className="kinetic-ribbons" aria-hidden="true">
      <svg viewBox="0 0 900 760" fill="none" preserveAspectRatio="xMidYMid slice">
        <path
          d="M840 -60C680 95 760 290 560 420C360 550 220 520 40 770"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="2.5"
        />
        <path
          d="M910 -20C735 135 805 330 600 462C395 594 255 568 85 810"
          stroke="rgba(0,159,227,0.34)"
          strokeWidth="3"
        />
        <path
          d="M965 30C790 185 845 375 645 505C445 635 305 612 135 845"
          stroke="rgba(255,255,255,0.11)"
          strokeWidth="1.75"
        />
        <circle cx="715" cy="180" r="210" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <circle cx="715" cy="180" r="265" stroke="rgba(255,255,255,0.05)" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

/**
 * Divisor orgânico multicamada com ondas em movimento contínuo (GPU transform).
 */
export function WaveDivider({
  bg = 'transparent',
  fill = '#ffffff',
  accent = '#009fe3',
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
      <svg className="wave-svg" viewBox="0 0 1440 140" preserveAspectRatio="none">
        <g className="wave-layer-slow">
          <path
            d="M-100,66 C180,4 440,128 750,52 C1050,-18 1280,108 1540,28 L1540,142 L-100,142 Z"
            fill={fill}
            fillOpacity="0.24"
          />
          <path
            d="M-100,66 C180,4 440,128 750,52 C1050,-18 1280,108 1540,28"
            fill="none"
            stroke="#cb0615"
            strokeOpacity="0.32"
            strokeWidth="2.5"
          />
        </g>
        <g className="wave-layer-mid">
          <path
            d="M-100,32 C210,126 520,-6 840,68 C1120,132 1320,16 1540,74 L1540,142 L-100,142 Z"
            fill={fill}
            fillOpacity="0.52"
          />
          <path
            d="M-100,32 C210,126 520,-6 840,68 C1120,132 1320,16 1540,74"
            fill="none"
            stroke={accent}
            strokeOpacity="0.62"
            strokeWidth="3"
          />
        </g>
        <path
          d="M-100,92 C230,18 550,134 890,64 C1165,8 1350,96 1540,54 L1540,142 L-100,142 Z"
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
        <a className="eyebrow inline-flex items-center gap-2 text-white/80 hover:text-white" href={resolveIvemHref('/index.html')}>
          <span className="h-2 w-2 rounded-full bg-azure" /> IVEM / INSTITUTO VIVER EM MOVIMENTO
        </a>
        <h1 className="display mt-6 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base text-white/90 md:text-lg">{intro}</p>
      </div>
      <WaveDivider overlay fill={into} accent="#009fe3" />
    </section>
  );
}
