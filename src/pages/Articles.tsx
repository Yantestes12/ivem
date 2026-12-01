import { ArrowDownToLine, ArrowLeft, Calendar, FileText } from 'lucide-react';
import { PageHero, WaveDivider } from '../components/UI';
import { resolveIvemAsset, resolveIvemHref } from '../utils/paths';

const articleCards = [
  {
    href: '/artigos/lista-confirmados-ja-esta-disponivel.html',
    img: '/img/destaques/artigo-confirmados.webp',
    alt: 'Participantes reunidos no aquecimento oficial da Corrida e Caminhada Rio Sem Parar',
    category: 'COMUNICADO OFICIAL',
    title: 'Lista de Confirmados já está disponível',
    summary:
      'Confira a relação oficial dos participantes confirmados, lista principal dos 1.000 primeiros e cadastros reserva da Corrida e Caminhada - Esporte Sem Parar.',
    date: '23 de julho de 2026',
  },
  {
    href: '/artigos/corrida-caminhada-esporte-sem-parar.html',
    img: '/img/destaques/artigo-credenciamento.webp',
    alt: 'Recepção e credenciamento de participantes na Corrida e Caminhada Esporte Sem Parar',
    category: 'ESPORTE E COMUNIDADE',
    title: 'Corrida e Caminhada - Esporte Sem Parar reúne 1.000 participantes',
    summary:
      'Evento do Instituto IVEM alcança um marco importante na Praça Ferreira Souto e reforça o esporte como instrumento de inclusão, cidadania e transformação social.',
    date: '26 de julho de 2026',
  },
  {
    href: '/artigos/esporte-cidadania-transformacao-social.html',
    img: '/img/destaques/artigo-cidadania.webp',
    alt: 'Participantes em atividade esportiva comunitária do Instituto IVEM',
    category: 'ESPORTE SOCIAL',
    title: 'Esporte, cidadania e transformação social',
    summary:
      'Como projetos esportivos gratuitos fortalecem vínculos, ampliam oportunidades e promovem saúde nas comunidades atendidas.',
    date: '15 de julho de 2026',
  },
];

export function ArticlesIndex() {
  return (
    <>
      <PageHero
        title="Artigos e Comunicados"
        intro="Publicações oficiais, listas de inscritos e novidades dos projetos do Instituto IVEM."
      />
      <section className="shell section-space">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articleCards.map((art) => (
            <article
              key={art.href}
              className="kinetic-card group flex flex-col overflow-hidden rounded-tr-[44px] rounded-bl-2xl border border-black/10 bg-white shadow-xs"
            >
              <a href={resolveIvemHref(art.href)} className="overflow-hidden">
                <img
                  src={resolveIvemAsset(art.img)}
                  alt={art.alt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <span className="eyebrow text-brand">{art.category}</span>
                <h2 className="mt-3 text-xl font-bold">
                  <a href={resolveIvemHref(art.href)} className="hover:text-brand">
                    {art.title}
                  </a>
                </h2>
                <p className="my-3 text-sm text-muted">{art.summary}</p>
                <p className="mt-auto flex items-center gap-2 pt-3 text-xs text-muted">
                  <Calendar size={14} /> {art.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <WaveDivider bg="#ffffff" fill="#191b22" accent="#cb0615" />
    </>
  );
}

export function ArticleListaConfirmados() {
  return (
    <>
      <PageHero
        title="Lista de Confirmados já está disponível"
        intro="Corrida e Caminhada - Esporte Sem Parar · Comunicado oficial emitido em 23 de julho de 2026."
      />
      <section className="shell section-space max-w-4xl">
        <a className="text-link mb-8" href={resolveIvemHref('/artigos.html')}>
          <ArrowLeft size={18} /> Voltar para Artigos
        </a>
        <div className="mb-10 overflow-hidden rounded-tr-[56px] rounded-bl-3xl border border-black/10 shadow-md">
          <img
            src={resolveIvemAsset('/img/destaques/artigo-confirmados.webp')}
            alt="Participantes confirmados reunidos na Corrida e Caminhada do Instituto IVEM"
            className="max-h-[440px] w-full object-cover"
          />
        </div>
        <div className="mb-10 rounded-2xl bg-paper p-8">
          <h2 className="mb-3 flex items-center gap-2 text-2xl font-bold">
            <FileText className="text-brand" /> Listas Oficiais em PDF
          </h2>
          <p className="mb-6 text-sm text-muted">
            Consulte os documentos oficiais publicados pelo Instituto IVEM para todas as modalidades
            do evento na Praça Ferreira Souto (Praça do Rosa).
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={resolveIvemAsset('/uploads/artigos/lista_confirmados_divulgacao.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="button compact"
            >
              Lista de Confirmados <ArrowDownToLine size={16} />
            </a>
            <a
              href={resolveIvemAsset('/uploads/artigos/lista_principal_1000_primeiros.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="button compact"
            >
              Lista Principal (1.000 primeiros) <ArrowDownToLine size={16} />
            </a>
            <a
              href={resolveIvemAsset('/uploads/artigos/lista_nao_confirmados_divulgacao.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="button compact"
            >
              Não Confirmados / Reserva <ArrowDownToLine size={16} />
            </a>
            <a
              href={resolveIvemAsset('/uploads/artigos/cadastro_reserva.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="button compact"
            >
              Cadastro Reserva (PDF) <ArrowDownToLine size={16} />
            </a>
          </div>
        </div>
        <div className="space-y-4 text-muted">
          <p>
            A espera acabou! A relação oficial dos participantes confirmados da Corrida e Caminhada -
            Esporte Sem Parar reúne os inscritos confirmados para todas as modalidades e foi emitida
            em 23 de julho de 2026.
          </p>
          <p>
            O Instituto Viver em Movimento agradece a todos os participantes, voluntários e parceiros
            que contribuíram para a realização deste grande encontro esportivo no Rio de Janeiro.
          </p>
        </div>
      </section>
      <WaveDivider bg="#ffffff" fill="#191b22" accent="#cb0615" />
    </>
  );
}

export function ArticleCorridaEsporteSemParar() {
  return (
    <>
      <PageHero
        title="Corrida e Caminhada - Esporte Sem Parar reúne 1.000 participantes"
        intro="26 de julho de 2026 · Praça Ferreira Souto (Praça do Rosa), Rio de Janeiro."
      />
      <section className="shell section-space max-w-4xl">
        <a className="text-link mb-8" href={resolveIvemHref('/artigos.html')}>
          <ArrowLeft size={18} /> Voltar para Artigos
        </a>
        <div className="mb-10 overflow-hidden rounded-tr-[56px] rounded-bl-3xl border border-black/10 shadow-md">
          <img
            src={resolveIvemAsset('/img/destaques/artigo-credenciamento.webp')}
            alt="Entrega de kit e recepção aos participantes da Corrida e Caminhada Esporte Sem Parar"
            className="max-h-[440px] w-full object-cover"
          />
        </div>
        <div className="mb-8 grid gap-4 rounded-2xl bg-paper p-6 sm:grid-cols-3">
          <div><strong className="block text-sm text-brand">Concentração</strong><span className="text-lg font-bold">7h30</span></div>
          <div><strong className="block text-sm text-brand">Largada</strong><span className="text-lg font-bold">8h00</span></div>
          <div><strong className="block text-sm text-brand">Encerramento</strong><span className="text-lg font-bold">10h00</span></div>
        </div>
        <div className="space-y-4 text-muted">
          <p>
            A Corrida e Caminhada - Esporte Sem Parar, promovida pelo Instituto Viver em Movimento
            (IVEM), alcançou 1.000 participantes inscritos e mais 100 em lista de reserva na Praça
            Ferreira Souto (Praça do Rosa), no Rio de Janeiro.
          </p>
          <p>
            Todos os inscritos confirmados receberam gratuitamente kit completo com camisa oficial,
            boné e garrafa, em uma manhã dedicada à saúde, cidadania e integração comunitária em
            parceria com o Ministério do Esporte.
          </p>
          <div className="pt-4">
            <a
              href={resolveIvemAsset('/uploads/artigos/lista_principal_1000_primeiros.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="button compact"
            >
              Baixar Lista dos 1.000 Inscritos (PDF) <ArrowDownToLine size={16} />
            </a>
          </div>
        </div>
      </section>
      <WaveDivider bg="#ffffff" fill="#191b22" accent="#cb0615" />
    </>
  );
}

export function ArticleEsporteCidadania() {
  return (
    <>
      <PageHero
        title="Esporte, cidadania e transformação social"
        intro="15 de julho de 2026 · Reflexões sobre inclusão e acesso gratuito ao esporte."
      />
      <section className="shell section-space max-w-4xl">
        <a className="text-link mb-8" href={resolveIvemHref('/artigos.html')}>
          <ArrowLeft size={18} /> Voltar para Artigos
        </a>
        <div className="mb-10 overflow-hidden rounded-tr-[56px] rounded-bl-3xl border border-black/10 shadow-md">
          <img
            src={resolveIvemAsset('/img/destaques/artigo-cidadania.webp')}
            alt="Participantes sorrindo em atividade esportiva comunitária promovida pelo Instituto IVEM"
            className="max-h-[440px] w-full object-cover"
          />
        </div>
        <div className="space-y-5 text-muted">
          <p>
            O esporte tem uma força que vai além da prática física. Em comunidades com pouco acesso
            a equipamentos públicos, atividades esportivas organizadas criam rotina, pertencimento
            e referência positiva para crianças, jovens, adultos e pessoas idosas.
          </p>
          <h2 className="text-2xl font-bold text-ink">Mais do que treino</h2>
          <p>
            Quando um núcleo esportivo é bem conduzido, ele se torna um ambiente de convivência,
            respeito mútuo, cuidado com a saúde e trabalho em equipe que acompanha os participantes
            dentro e fora das quadras.
          </p>
          <h2 className="text-2xl font-bold text-ink">O papel do Instituto IVEM</h2>
          <p>
            O Instituto Viver em Movimento desenvolve projetos gratuitos com foco em inclusão, saúde
            e cidadania em todo o Estado do Rio de Janeiro, sempre com acompanhamento de
            profissionais qualificados.
          </p>
        </div>
      </section>
      <WaveDivider bg="#ffffff" fill="#191b22" accent="#cb0615" />
    </>
  );
}
