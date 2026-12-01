import { ArrowUpRight, Check } from 'lucide-react';
import { Hero } from '../components/Hero';
import { KineticRibbons, LinkButton, WaveDivider } from '../components/UI';
import { VideoReel } from '../components/VideoReel';
import { executionHighlights, projects } from '../data/site';
import content from '../data/content/index.json';
import { resolveIvemAsset, resolveIvemHref } from '../utils/paths';

export function Home() {
  const about = content.sections[0].blocks.filter((b) => b.tag === 'p');
  const partner = content.sections[3].blocks;
  return (
    <>
      <Hero />

      {/* 01 / QUEM SOMOS */}
      <section
        id="quem-somos"
        className="shell section-space grid items-center gap-12 lg:grid-cols-2 lg:gap-18"
      >
        <div className="relative">
          <img
            className="aspect-[5/4] w-full rounded-2xl object-cover shadow-lg"
            src={resolveIvemAsset('/img/destaques/quem-somos.webp')}
            alt="Participantes celebrando em ação esportiva comunitária do Instituto IVEM"
            loading="lazy"
            decoding="async"
          />
          <div className="mt-4 inline-block rounded-xl bg-brand px-6 py-4 text-white shadow-md sm:absolute sm:-bottom-5 sm:right-5 sm:mt-0">
            <span className="display text-2xl sm:text-3xl">
              ESPORTE GRATUITO
              <br />
              NAS COMUNIDADES
            </span>
          </div>
        </div>
        <div>
          <p className="eyebrow border-l-[3px] border-brand pl-3 text-brand">01 / QUEM SOMOS</p>
          <h2 className="display my-5 text-4xl md:text-5xl">
            O esporte como caminho de inclusão e saúde
          </h2>
          {about.map((b) => (
            <p className="mb-4 text-muted" key={b.text}>
              {b.text}
            </p>
          ))}
          <div className="mt-7">
            <LinkButton href="/instituto.html">Conheça o Instituto</LinkButton>
          </div>
        </div>
      </section>

      <WaveDivider bg="#ffffff" fill="#191b22" />

      {/* NOSSO IMPACTO */}
      <section className="relative overflow-hidden bg-ink py-14 text-white">
        <div className="shell relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow border-l-[3px] border-brand pl-3 text-white/85">
              ATUAÇÃO INSTITUCIONAL
            </p>
            <h2 className="text-sm text-white/70">Presença comunitária no Estado do Rio de Janeiro</h2>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              ['+20', 'municípios atendidos'],
              ['+50', 'núcleos esportivos'],
              ['+5.000', 'pessoas beneficiadas por ano'],
              ['100%', 'atividades gratuitas'],
            ].map(([n, label]) => (
              <div key={n} className="border-l-2 border-brand pl-5">
                <strong className="display text-5xl md:text-6xl">{n}</strong>
                <p className="mt-2 text-sm text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider bg="#191b22" fill="#ffffff" />

      {/* 02 / NOSSOS PROJETOS */}
      <section id="projetos" className="shell section-space">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow border-l-[3px] border-brand pl-3 text-brand">
              02 / NOSSOS PROJETOS
            </p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              Programas gratuitos para todas as idades
            </h2>
          </div>
          <a className="text-link" href={resolveIvemHref('/projetos.html')}>
            Todos os projetos <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className="kinetic-card group flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-white shadow-xs"
            >
              <a
                href={resolveIvemHref(`/projetos.html#${p.id}`)}
                className="relative block overflow-hidden"
              >
                <img
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  src={resolveIvemAsset(p.image)}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-brand transition-transform duration-400 group-hover:scale-x-100" />
              </a>
              <div className="flex flex-1 flex-col p-7">
                <p className="eyebrow text-brand">
                  0{i + 1} / {p.category}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{p.name}</h3>
                <p className="my-4 flex-1 text-sm text-muted">{p.text}</p>
                <a className="text-link mt-2" href={resolveIvemHref(`/projetos.html#${p.id}`)}>
                  Conheça o projeto <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <WaveDivider bg="#ffffff" fill="#f5f4f1" />

      {/* 03 / FOTOS E VÍDEO */}
      <section id="execucao" className="bg-paper py-16 md:py-22">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow border-l-[3px] border-brand pl-3 text-brand">
                03 / FOTOS E VÍDEO
              </p>
              <h2 className="display mt-3 text-4xl md:text-5xl">Registros das nossas ações</h2>
              <p className="mt-3 max-w-2xl text-muted">
                Acompanhe fotos e vídeo das atividades esportivas gratuitas realizadas pelo Instituto
                Viver em Movimento em parceria com o Ministério do Esporte.
              </p>
            </div>
            <LinkButton href="/galeria.html">Ver todas as 222 fotos</LinkButton>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:auto-rows-[250px] lg:grid-cols-[1.12fr_1.12fr_0.92fr] lg:auto-rows-[265px] xl:auto-rows-[295px]">
            {executionHighlights.map((item) => (
              <a
                key={item.src}
                href={resolveIvemHref('/galeria.html')}
                className="kinetic-card group relative overflow-hidden rounded-2xl bg-ink shadow-sm aspect-[16/10] sm:aspect-auto sm:h-full"
              >
                <img
                  src={resolveIvemAsset(item.src)}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/18 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="eyebrow block text-[10px] text-white/80">{item.tag}</span>{' '}
                  <p className="mt-1 text-base font-bold leading-snug md:text-lg">{item.title}</p>
                </div>
              </a>
            ))}

            <VideoReel className="aspect-[9/14] max-h-[540px] sm:aspect-auto sm:max-h-none sm:row-span-2 lg:col-start-3 lg:row-start-1 lg:row-span-2" />
          </div>
        </div>
      </section>

      <WaveDivider bg="#f5f4f1" fill="#b20512" />

      {/* 04 / SEJA PARCEIRO */}
      <section className="partner-section">
        <KineticRibbons />
        <div className="shell relative z-10 grid gap-12 py-20 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow border-l-[3px] border-white/80 pl-3 text-white/85">
              04 / PARCERIAS INSTITUCIONAIS
            </p>
            <h2 className="display my-5 text-5xl md:text-6xl">
              Seja parceiro
              <br />
              do Instituto IVEM
            </h2>
            {partner
              .filter((b) => b.tag === 'p')
              .map((b) => (
                <p className="mb-4 max-w-xl text-white/90" key={b.text}>
                  {b.text}
                </p>
              ))}
            <div className="mt-8">
              <LinkButton href="/captacao.html" light>
                Entenda como apoiar
              </LinkButton>
            </div>
          </div>
          <div className="self-center rounded-2xl bg-white p-8 text-ink shadow-xl">
            <h3 className="mb-5 text-2xl font-bold">Benefícios para parceiros</h3>
            <ul className="space-y-4 text-sm text-muted">
              {partner
                .filter((b) => b.tag === 'li')
                .map((b) => (
                  <li key={b.text} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Check size={14} />
                    </span>
                    <span className="text-ink/90">{b.text}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
