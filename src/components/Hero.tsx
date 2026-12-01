import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import content from '../data/content/index.json';
import { LinkButton, WaveDivider } from './UI';
import { resolveIvemAsset } from '../utils/paths';

const SLIDE_INTERVAL_MS = 4500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const slides = content.slides;
  const slide = slides[index] || slides[0];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [index, slides.length]);

  const totalFormatted = String(slides.length).padStart(2, '0');
  const currentFormatted = String(index + 1).padStart(2, '0');

  return (
    <section
      className="hero"
      aria-roledescription="carrossel"
      aria-label="Destaques do Instituto IVEM"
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

      <div className="shell relative z-10 py-14 md:py-18">
        <div className="max-w-2xl">
          <p className="eyebrow border-l-[3px] border-white pl-3.5 tracking-[0.18em] text-white/95">
            ESPORTE, INCLUSÃO E CIDADANIA
          </p>

          <div aria-live="polite" aria-atomic="true">
            <h1 className="display my-5 text-[clamp(3.1rem,6.3vw,6.2rem)] leading-[0.95]">
              {slide.title}
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/92 md:text-lg">
              {slide.text}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <LinkButton href={`/${slide.href}`} light>
              {slide.label}
            </LinkButton>
            <a
              href="#execucao"
              className="inline-flex items-center gap-2 rounded-[10px] border border-white/40 bg-black/15 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/15"
            >
              Ver fotos e vídeo
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 sm:gap-4">
            <span className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums">
              {currentFormatted}
              <span className="text-white/55"> / {totalFormatted}</span>
            </span>
            <div className="flex gap-2">
              {slides.map((s, i) => (
                <button
                  key={`${s.image}-${i === index ? 'active' : 'idle'}`}
                  type="button"
                  aria-label={`Mostrar foto ${i + 1}: ${s.title}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className={`slide-dot ${i === index ? 'active' : ''}`}
                />
              ))}
            </div>
            <button
              type="button"
              className="hero-control"
              aria-label="Foto anterior"
              onClick={() => setIndex((index + slides.length - 1) % slides.length)}
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              className="hero-control"
              aria-label="Próxima foto"
              onClick={() => setIndex((index + 1) % slides.length)}
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>

      <WaveDivider overlay fill="#ffffff" />
    </section>
  );
}
