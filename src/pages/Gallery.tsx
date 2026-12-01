import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X, Maximize2, Images } from 'lucide-react';
import content from '../data/content/galeria.json';
import { PageHero, WaveDivider } from '../components/UI';
import { GalleryImage } from '../components/GalleryImage';
import { resolveIvemAsset } from '../utils/paths';

type GalleryBlock = {
  tag: string;
  src: string;
  thumb?: string;
  category?: string;
  orientation?: string;
  code?: string;
  text: string;
};

const PAGE_BATCH = 36;

export function Gallery() {
  const allPhotos = useMemo(
    () => (content.sections[0].blocks as GalleryBlock[]).filter((b) => b.tag === 'img'),
    [],
  );

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of allPhotos) {
      const cat = p.category || 'Registros';
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return [
      { label: 'Todas', count: allPhotos.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [allPhotos]);

  const [activeCategory, setActiveCategory] = useState('Todas');
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH);
  const [selected, setSelected] = useState(0);

  const filteredPhotos = useMemo(
    () =>
      activeCategory === 'Todas'
        ? allPhotos
        : allPhotos.filter((p) => (p.category || 'Registros') === activeCategory),
    [allPhotos, activeCategory],
  );

  const visiblePhotos = useMemo(
    () => filteredPhotos.slice(0, visibleCount),
    [filteredPhotos, visibleCount],
  );

  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    const close = () => {
      document.body.style.overflow = '';
      opener.current?.focus();
    };
    modal.addEventListener('close', close);
    return () => {
      modal.removeEventListener('close', close);
      document.body.style.overflow = '';
    };
  }, []);

  function selectCategory(cat: string) {
    setActiveCategory(cat);
    setVisibleCount(PAGE_BATCH);
    setSelected(0);
  }

  function step(direction: number) {
    if (filteredPhotos.length === 0) return;
    setSelected((i) => (i + direction + filteredPhotos.length) % filteredPhotos.length);
  }

  const currentModalPhoto = filteredPhotos[selected] || filteredPhotos[0];
  const remaining = Math.max(0, filteredPhotos.length - visiblePhotos.length);

  return (
    <>
      <PageHero title={content.heading} intro={content.intro} into="#ffffff" />

      <section className="shell section-space">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow flex items-center gap-2 text-brand">
              <Images size={15} /> REGISTROS DE EXECUÇÃO · ACERVO COMPLETO
            </p>
            <h2 className="display mt-2 text-3xl md:text-4xl">
              Movimento real em <span className="text-brand">cada registro.</span>
            </h2>
          </div>
          <p className="text-sm font-semibold text-muted">
            Exibindo <strong className="text-ink">{visiblePhotos.length}</strong> de{' '}
            <strong className="text-ink">{filteredPhotos.length}</strong> fotos
          </p>
        </div>

        {/* Filtros por momento da execução */}
        <div
          className="mb-9 flex flex-wrap gap-2.5"
          role="toolbar"
          aria-label="Filtrar fotos por momento do evento"
        >
          {categories.map((cat) => {
            const active = cat.label === activeCategory;
            return (
              <button
                key={cat.label}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(cat.label)}
                className={`filter-pill ${active ? 'is-active' : ''}`}
              >
                <span>{cat.label}</span>
                <span className="filter-pill-count">{cat.count}</span>
              </button>
            );
          })}
        </div>

        {/* Grade de fotos */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((p, i) => {
            const thumbSrc = p.thumb || p.src;
            return (
              <button
                type="button"
                className="kinetic-card group relative overflow-hidden rounded-tr-[44px] rounded-bl-2xl bg-paper text-left shadow-xs"
                key={p.src}
                aria-label={`Ampliar: ${p.text}`}
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setSelected(i);
                  dialog.current?.showModal();
                  document.body.style.overflow = 'hidden';
                }}
              >
                <GalleryImage
                  src={resolveIvemAsset(thumbSrc)}
                  alt={p.text}
                  orientation={p.orientation}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {p.category && (
                  <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-xs">
                    {p.category}
                  </span>
                )}
                <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-white/95 p-3 text-ink shadow-md transition-transform duration-300 group-hover:scale-110">
                  <Maximize2 size={17} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Paginação progressiva rápida + opção de mostrar todas */}
        {remaining > 0 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 border-t border-black/8 pt-10">
            <button
              type="button"
              className="button"
              onClick={() => setVisibleCount((c) => c + PAGE_BATCH)}
            >
              Carregar mais fotos (+{Math.min(PAGE_BATCH, remaining)})
            </button>
            {remaining > PAGE_BATCH && (
              <button
                type="button"
                className="button outline"
                onClick={() => setVisibleCount(filteredPhotos.length)}
              >
                Mostrar todas as {filteredPhotos.length} fotos
              </button>
            )}
          </div>
        )}
      </section>

      <WaveDivider bg="#ffffff" fill="#191b22" accent="#cb0615" />

      <dialog
        ref={dialog}
        aria-label="Foto ampliada"
        className="gallery-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        {currentModalPhoto && (
          <div className="relative">
            <button
              autoFocus
              type="button"
              className="absolute right-3.5 top-3.5 z-10 rounded-full bg-white/95 p-3 text-ink shadow-lg transition hover:scale-105"
              aria-label="Fechar foto"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
            <GalleryImage
              key={currentModalPhoto.src}
              expanded
              src={resolveIvemAsset(currentModalPhoto.src)}
              alt={currentModalPhoto.text}
            />
            <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#151821] px-5 py-4 text-white">
              <button
                type="button"
                className="hero-control"
                aria-label="Foto anterior"
                onClick={() => step(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <div aria-live="polite" className="text-center">
                {currentModalPhoto.category && (
                  <span className="eyebrow block text-[10px] text-azure">
                    {currentModalPhoto.category}
                  </span>
                )}
                <p className="mt-0.5 text-sm text-white/90">
                  {currentModalPhoto.text} ·{' '}
                  <strong className="tabular-nums">
                    {selected + 1}/{filteredPhotos.length}
                  </strong>
                </p>
              </div>
              <button
                type="button"
                className="hero-control"
                aria-label="Próxima foto"
                onClick={() => step(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
