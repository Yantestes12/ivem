import { ArrowUpRight, Camera } from 'lucide-react';
import { Hero } from '../components/Hero';
import { KineticRibbons, LinkButton, WaveDivider } from '../components/UI';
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
      <section id="quem-somos" className="shell section-space grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 h-full w-full rounded-tr-[104px] rounded-bl-[44px] border-2 border-azure/25"
          />
          <img
            className="relative aspect-[5/4] w-full rounded-tr-[100px] rounded-bl-[40px] object-cover shadow-xl"
            src={resolveIvemAsset('/img/destaques/quem-somos.webp')}
            alt="Participantes celebrando em ação esportiva comunitária do Instituto IVEM"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute -bottom-5 right-5 rounded-tl-3xl rounded-br-2xl bg-brand px-7 py-5 text-white shadow-lg">
            <span className="display text-3xl">
              ESPORTE QUE
              <br />
              ABRE CAMINHOS.
            </span>
          </div>
        </div>
        <div>
          <p className="eyebrow flex items-center gap-2 text-brand">
            <span className="h-2 w-6 rounded-full bg-brand" /> 01 / QUEM SOMOS
          </p>
          <h2 className="display my-5 text-4xl md:text-5xl">
            O esporte como ferramenta de <span className="text-brand">transformação social.</span>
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

      <WaveDivider bg="#ffffff" fill="#191b22" accent="#cb0615" />

      {/* NOSSO IMPACTO */}
      <section className="relative overflow-hidden bg-ink py-14 text-white">
        <div className="shell relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow flex items-center gap-2 text-azure">
              <span className="h-2 w-2 rounded-full bg-azure" /> NOSSO IMPACTO
            </p>
            <h2 className="text-sm text-white/75">Em movimento pelo Estado do Rio de Janeiro</h2>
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

      <WaveDivider bg="#191b22" fill="#ffffff" accent="#009fe3" />

      {/* 02 / NOSSOS PROJETOS */}
      <section id="projetos" className="shell section-space">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-2 text-brand">
              <span className="h-2 w-6 rounded-full bg-brand" /> 02 / NOSSOS PROJETOS
            </p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              Muitas formas de <span className="text-brand">transformar.</span>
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
              className="kinetic-card group flex flex-col overflow-hidden rounded-tr-[52px] rounded-bl-3xl border border-black/8 bg-white shadow-xs"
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
                <span className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-brand via-azure to-brand transition-transform duration-500 group-hover:scale-x-100" />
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

      <WaveDivider bg="#ffffff" fill="#f5f4f1" accent="#cb0615" />

      {/* 03 / REGISTROS EM MOVIMENTO */}
      <section id="execucao" className="bg-paper py-16 md:py-22">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow flex items-center gap-2 text-brand">
                <Camera size={15} /> 03 / EXECUÇÃO REAL EM CAMPO
              </p>
              <h2 className="display mt-3 text-4xl md:text-5xl">
                Energia que <span className="text-brand">move comunidades.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                Confira os registros oficiais das ações esportivas gratuitas realizadas pelo
                Instituto Viver em Movimento em parceria com o Ministério do Esporte.
              </p>
            </div>
            <LinkButton href="/galeria.html">Ver todas as 222 fotos</LinkButton>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {executionHighlights.map((item) => (
              <a
                key={item.src}
                href={resolveIvemHref('/galeria.html')}
                className={`group relative overflow-hidden rounded-tr-[44px] rounded-bl-2xl bg-ink shadow-sm ${item.span}`}
              >
                <img
                  src={resolveIvemAsset(item.src)}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${item.aspect}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="eyebrow inline-block rounded-full bg-brand/90 px-3 py-0.5 text-[10px] text-white">
                    {item.tag}
                  </span>
                  <p className="mt-2 text-base font-bold leading-snug md:text-lg">{item.title}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider bg="#f5f4f1" fill="#b80513" accent="#009fe3" />

      {/* 04 / SEJA PARCEIRO */}
      <section className="partner-section">
        <KineticRibbons />
        <div className="shell relative z-10 grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow text-white/75">04 / JUNTOS, VAMOS ALÉM</p>
            <h2 className="display my-5 text-5xl md:text-6xl">
              Seja parceiro
              <br />
              do Instituto IVEM.
            </h2>
            {partner
              .filter((b) => b.tag === 'p')
              .map((b) => (
                <p className="mb-4 max-w-xl text-white/88" key={b.text}>
                  {b.text}
                </p>
              ))}
            <div className="mt-8">
              <LinkButton href="/captacao.html" light>
                Entenda como apoiar
              </LinkButton>
            </div>
          </div>
          <div className="self-center rounded-3xl border border-white/25 bg-white/10 p-8 backdrop-blur-xs">
            <h3 className="mb-5 text-2xl font-bold">Benefícios para parceiros</h3>
            <ul className="space-y-4">
              {partner
                .filter((b) => b.tag === 'li')
                .map((b) => (
                  <li key={b.text} className="flex gap-3">
                    <ArrowUpRight className="shrink-0 text-azure" size={20} />
                    {b.text}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
