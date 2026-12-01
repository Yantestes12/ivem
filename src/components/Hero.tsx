import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import content from '../data/content/index.json';
import { KineticRibbons, LinkButton, WaveDivider } from './UI';
import { resolveIvemAsset, resolveIvemHref } from '../utils/paths';

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = content.slides;
  const slide = slides[index];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, index, slides.length]);

  return (
    <section
      className="hero"
      aria-roledescription="carrossel"
      aria-label="Destaques do Instituto IVEM"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <img
          key={s.image}
          className={`hero-photo-layer ${i === index ? 'is-active' : ''}`}
          src={resolveIvemAsset(s.image)}
          alt=""
          fetchPriority={i === 0 ? 'high' : 'auto'}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ))}
      <div className="hero-shade" />
      <KineticRibbons />

      <div className="shell relative z-10 py-14 md:py-22">
        <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/15 px-4 py-1.5 backdrop-blur-xs">
          <span className="h-2 w-2 rounded-full bg-azure" /> ESPORTE, INCLUSÃO E CIDADANIA EM MOVIMENTO
        </p>

        <div aria-live="polite" aria-atomic="true">
          <h1 className="display my-7 max-w-2xl text-[clamp(3.4rem,7.3vw,7.4rem)] leading-[.94] drop-shadow-xs">
            {slide.title}
          </h1>
          <p className="mb-9 max-w-lg text-base leading-relaxed text-white/92 md:text-lg">
            {slide.text}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <LinkButton href={`/${slide.href}`} light>
            {slide.label}
          </LinkButton>
          <a
            href={resolveIvemHref('/galeria.html')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-4 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
          >
            Ver registros de execução
          </a>
        </div>

        <div className="mt-12 flex items-center gap-5">
          <span className="text-sm font-semibold tabular-nums">
            0{index + 1}
            <span className="text-white/55"> / 0{slides.length}</span>
          </span>
          <div className="flex gap-2.5">
            {slides.map((s, i) => (
              <button
                key={s.title}
                aria-label={`Mostrar destaque ${i + 1}: ${s.title}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`slide-dot ${i === index ? 'active' : ''} ${paused ? 'is-paused' : ''}`}
              />
            ))}
          </div>
          <button
            className="hero-control"
            aria-label="Slide anterior"
            onClick={() => setIndex((index + slides.length - 1) % slides.length)}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            className="hero-control"
            aria-label="Próximo slide"
            onClick={() => setIndex((index + 1) % slides.length)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="absolute bottom-28 right-10 z-10 hidden rounded-2xl border border-white/25 bg-black/45 px-5 py-3.5 text-right text-xs tracking-widest backdrop-blur-sm lg:block">
        REGISTRO OFICIAL · RIO DE JANEIRO
        <br />
        <strong className="display text-xl tracking-normal text-white">
          VIVER É ESTAR EM MOVIMENTO.
        </strong>
      </div>

      <WaveDivider overlay fill="#ffffff" accent="#009fe3" />
    </section>
  );
}
