import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownToLine,
  Building2,
  Calendar,
  FileSpreadsheet,
  FileText,
  Mail,
  MessageSquare,
  Search,
  ShieldCheck,
} from 'lucide-react';
import content from '../data/content/transparencia.json';
import noticesData from '../content/notices.json';
import { LinkButton, PageHero, WaveDivider } from '../components/UI';
import { resolveIvemAsset, resolveIvemHref } from '../utils/paths';

const institutionRows = [
  { label: 'Razão Social', value: 'Instituto Viver em Movimento (IVEM)' },
  {
    label: 'Endereço da Sede',
    value:
      'Rua José Francisco Sanguedo, nº 98, Centro, Campos dos Goytacazes, RJ, CEP 28010-290',
  },
  {
    label: 'Telefones Oficiais',
    value: '(22) 99724-2826 e (22) 9909-9578',
  },
  {
    label: 'Contatos Oficiais',
    value:
      'Institucional: contato@institutoivem.com.br | Contratações: institutoivemcontratacao@gmail.com | DPO (LGPD): ivemcomunic@gmail.com',
  },
  {
    label: 'Natureza Jurídica',
    value:
      'Organização da Sociedade Civil (OSC), Associação Privada sem Fins Lucrativos (MROSC, Lei nº 13.019/2014)',
  },
];

const institutionalDocuments = [
  {
    title: 'Comprovante de Inscrição no CNPJ',
    text: 'Cartão CNPJ 12.713.711/0001-92 do Instituto IVEM para consulta pública.',
    path: '/img/cnpj-ivem.pdf',
    type: 'PDF',
  },
  {
    title: 'Painel de Parcerias e Emendas Discricionárias (PDF)',
    text: 'Painel oficial com dados consolidados das parcerias vinculadas ao Instituto IVEM.',
    path: '/img/painel-discricionarias-ivem.pdf',
    type: 'PDF',
  },
  {
    title: 'Painel Discricionárias e Legais de 07/04/2026 (PDF)',
    text: 'Extrato visual de parcerias e emendas discricionárias e legais (Transferegov).',
    path: '/img/discricionarias-legais-paineis-parcerias-ivem-07-04-26.pdf',
    type: 'PDF',
  },
  {
    title: 'Transparência 1: Discricionárias e Legais (XLSX)',
    text: 'Planilha completa de transparência e prestações de contas das parcerias do IVEM.',
    path: '/uploads/transparencia/discricionarias-legais-ivem.xlsx',
    type: 'XLSX',
  },
  {
    title: 'Transparência 2: Consolidação IVEM (XLSX)',
    text: 'Planilha consolidada dos instrumentos, saldos e liberações do Instituto IVEM.',
    path: '/img/transparencia-ivem.xlsx',
    type: 'XLSX',
  },
  {
    title: 'Painel Discricionárias: Planilha Base (XLSX)',
    text: 'Planilha XLSX com os dados do Painel Discricionárias do Instituto IVEM.',
    path: '/img/painel-discricionarias-ivem.xlsx',
    type: 'XLSX',
  },
  {
    title: 'Painel de Parcerias Discricionárias de 07/04/2026 (XLSX)',
    text: 'Planilha comparativa de parcerias discricionárias e legais (versão 07/04/2026).',
    path: '/img/discricionarias-legais-paineis-parcerias-ivem-07-04-26.xlsx',
    type: 'XLSX',
  },
  {
    title: 'Planilha de Parcerias Complementar IVEM (XLSX)',
    text: 'Arquivo XLSX complementar com registros de execução financeira das parcerias.',
    path: '/img/trasparencia-13-15-26-ive.xlsx',
    type: 'XLSX',
  },
];

const partnershipDocuments = [
  {
    project: 'Corrida e Caminhada do Rio Sem Parar',
    title: 'Termo de Fomento nº 989657/2025',
    subtitle: 'Termo nº 255/2025 | Ministério do Esporte | Valor: R$ 600.000,00',
    meta: 'Vigência: 29/12/2025 a 29/12/2026',
    path: '/documentos/transparencia/2025/termo-fomento-989657-2025-ivem.pdf',
  },
  {
    project: 'Corrida e Caminhada do Rio Sem Parar',
    title: 'Publicação no DOU: Termo nº 989657/2025',
    subtitle: 'Extrato oficial publicado no Diário Oficial da União, Seção 3',
    meta: 'Publicação: 12/01/2026',
    path: '/documentos/transparencia/2025/publicacao-dou-termo-fomento-989657-2025-ivem.pdf',
  },
  {
    project: 'Movimenta Rio',
    title: 'Termo de Fomento nº 989659/2025',
    subtitle: 'Ministério do Esporte | Valor: R$ 364.000,00',
    meta: 'Vigência: 29/12/2025 a 29/12/2026',
    path: '/documentos/transparencia/2025/termo-fomento-989659-2025-ivem.pdf',
  },
  {
    project: 'Movimenta Rio',
    title: 'Publicação no DOU: Termo nº 989659/2025',
    subtitle: 'Extrato oficial publicado no Diário Oficial da União, Seção 3',
    meta: 'Publicação: 12/01/2026',
    path: '/documentos/transparencia/2025/publicacao-dou-termo-fomento-989659-2025-ivem.pdf',
  },
  {
    project: 'Esporte Sem Parar',
    title: 'Termo de Fomento nº 989668/2025',
    subtitle: 'Termo nº 248/2025 | Ministério do Esporte | Valor: R$ 800.000,00',
    meta: 'Vigência: 24/12/2025 a 24/05/2027',
    path: '/documentos/transparencia/2025/termo-fomento-989668-2025-ivem.pdf',
  },
  {
    project: 'Esporte Sem Parar',
    title: 'Publicação no DOU: Termo nº 989668/2025',
    subtitle: 'Extrato oficial publicado no Diário Oficial da União, Seção 3',
    meta: 'Publicação: 09/01/2026',
    path: '/documentos/transparencia/2025/publicacao-dou-termo-fomento-989668-2025-ivem.pdf',
  },
];

export function Documents() {
  const projectFilters = useMemo(
    () => ['Todos', ...Array.from(new Set(partnershipDocuments.map((d) => d.project)))],
    [],
  );
  const [selectedProject, setSelectedProject] = useState('Todos');

  const visiblePartnerships = useMemo(
    () =>
      selectedProject === 'Todos'
        ? partnershipDocuments
        : partnershipDocuments.filter((d) => d.project === selectedProject),
    [selectedProject],
  );

  return (
    <>
      <PageHero title={content.heading} intro={content.intro} />
      <section className="shell section-space">
        <div className="mb-12 max-w-3xl">
          <h2 className="display mb-5 text-4xl">Compromisso com a transparência</h2>
          <p className="text-muted">
            {content.sections[0].blocks.find((b) => b.tag === 'p')?.text}
          </p>
        </div>

        <section id="dados-instituicao" className="mb-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-3 text-2xl font-bold">
              <Building2 className="text-brand" /> Dados da Instituição
            </h2>
            <span className="rounded-full bg-paper px-4 py-2 text-xs font-semibold">
              CNPJ 12.713.711/0001-92
            </span>
          </div>
          <div className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
            <div className="flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center">
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-8">
                <span className="w-44 shrink-0 text-sm font-bold text-ink">CNPJ</span>
                <span className="font-mono text-sm font-semibold text-ink">
                  12.713.711/0001-92
                </span>
              </div>
              <a
                href={resolveIvemAsset('/img/cnpj-ivem.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="button compact shrink-0"
              >
                Baixar Comprovante <ArrowDownToLine size={16} />
              </a>
            </div>
            {institutionRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 p-6 md:flex-row md:items-center md:gap-8"
              >
                <span className="w-44 shrink-0 text-sm font-bold text-ink">{row.label}</span>
                <span className="text-sm text-muted">{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Documentos Institucionais e Painéis</h2>
          <span className="rounded-full bg-paper px-4 py-2 text-xs">Acesso público</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {institutionalDocuments.map((doc) => (
            <article key={doc.title} className="flex flex-col rounded-2xl border border-black/10 p-7">
              {doc.type === 'XLSX' ? (
                <FileSpreadsheet className="mb-5 text-brand" />
              ) : (
                <FileText className="mb-5 text-brand" />
              )}
              <h3 className="text-xl font-bold">{doc.title}</h3>
              <p className="my-3 text-sm text-muted">{doc.text}</p>
              <a
                href={resolveIvemAsset(doc.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-auto pt-5"
              >
                Baixar {doc.type}
                <ArrowDownToLine size={18} />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14 mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-10">
          <h2 className="text-2xl font-bold">
            Termos de Fomento e Publicações no DOU (2025 a 2027)
          </h2>
          <span className="rounded-full bg-paper px-4 py-2 text-xs">Ministério do Esporte</span>
        </div>

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar documentos por projeto"
        >
          {projectFilters.map((proj) => {
            const active = selectedProject === proj;
            return (
              <button
                key={proj}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedProject(proj)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-brand text-white'
                    : 'border border-black/10 bg-paper text-ink hover:border-brand hover:text-brand'
                }`}
              >
                {proj}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visiblePartnerships.map((doc) => (
            <article key={doc.title} className="flex flex-col rounded-2xl border border-black/10 p-7">
              <div className="mb-4 flex items-center justify-between gap-2">
                <FileText className="text-brand" />
                <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink">
                  {doc.project}
                </span>
              </div>
              <h3 className="text-xl font-bold">{doc.title}</h3>
              <p className="mt-2 text-sm text-muted">{doc.subtitle}</p>
              <p className="my-2 text-xs font-semibold text-ink/75">{doc.meta}</p>
              <a
                href={resolveIvemAsset(doc.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-auto pt-4"
              >
                Visualizar / Baixar PDF
                <ArrowDownToLine size={18} />
              </a>
            </article>
          ))}
        </div>

        <section
          aria-labelledby="governanca-e-editais"
          className="mt-14 grid gap-6 border-t border-black/10 pt-10 md:grid-cols-2 lg:grid-cols-4"
        >
          <div className="flex flex-col rounded-2xl border border-black/10 p-7">
            <MessageSquare className="mb-5 text-brand" aria-hidden="true" />
            <h2 className="mb-2 text-xl font-bold">Ouvidoria Institucional</h2>
            <p className="mb-6 text-sm text-muted">
              Registre manifestações com protocolo e acompanhe o atendimento pela nossa equipe.
            </p>
            <div className="mt-auto">
              <LinkButton href="/ouvidoria.html">Acessar Ouvidoria</LinkButton>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl border border-black/10 p-7">
            <FileText className="mb-5 text-brand" aria-hidden="true" />
            <h3 id="governanca-e-editais" className="mb-2 text-xl font-bold">
              Editais e Chamamentos
            </h3>
            <p className="mb-6 text-sm text-muted">
              Consulte cotações prévias, termos de referência e prazos vigentes para fornecedores.
            </p>
            <div className="mt-auto">
              <LinkButton href="/editais.html">Ver editais</LinkButton>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl border border-black/10 p-7">
            <ShieldCheck className="mb-5 text-brand" aria-hidden="true" />
            <h3 className="mb-2 text-xl font-bold">Termos de Privacidade</h3>
            <p className="mb-6 text-sm text-muted">
              Política oficial de proteção de dados (Lei nº 13.709/2018 e ECA) e contato do DPO.
            </p>
            <div className="mt-auto">
              <LinkButton href="/privacidade.html">Ler termos</LinkButton>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl border border-black/10 p-7">
            <FileText className="mb-5 text-brand" aria-hidden="true" />
            <h3 id="regulamento-campanhas" className="mb-2 text-xl font-bold">
              Regulamento de Campanhas
            </h3>
            <p className="mb-6 text-sm text-muted">
              Consulte o regulamento geral das campanhas institucionais e ações comunitárias.
            </p>
            <div className="mt-auto">
              <LinkButton href="/regulamento-campanhas.html">Ler regulamento</LinkButton>
            </div>
          </div>
        </section>
      </section>
      <WaveDivider bg="#ffffff" fill="#191b22" />
    </>
  );
}

export function Notices() {
  const [now, setNow] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('Todos');

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(noticesData.items.map((item) => item.categoria))),
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const refNow = now ?? Date.now();
    return noticesData.items.filter((item) => {
      const isClosed = item.status === 'encerrado' || refNow > new Date(item.dataLimite).getTime();
      const extraTermo = (item as { termo?: string }).termo || '';
      const hay = `${item.titulo} ${item.categoria} ${extraTermo} ${item.descricao}`.toLowerCase();
      const matchQ = !q || hay.includes(q);
      const matchProj = projectFilter === 'Todos' || item.categoria === projectFilter;
      const matchStatus =
        statusFilter === 'Todos' ||
        (statusFilter === 'Abertos' && !isClosed) ||
        (statusFilter === 'Encerrados' && isClosed);
      return matchQ && matchProj && matchStatus;
    });
  }, [search, projectFilter, statusFilter, now]);

  return (
    <>
      <PageHero
        title="Editais e chamamentos"
        intro="Acompanhe nossos processos seletivos e oportunidades de fornecimento e parceria."
      />
      <section className="shell section-space">
        <div className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-brand p-8 text-white">
            <p className="eyebrow text-white/75">ENVIE SUAS PROPOSTAS</p>
            <h2 className="display my-4 text-3xl">Seleção e Chamamentos</h2>
            <p className="mb-6 text-sm text-white/85">
              Encaminhe sua documentação e propostas diretamente para o setor de contratações do
              Instituto IVEM.
            </p>
            <a className="button light" href={`mailto:${noticesData.proposalsEmail}`}>
              <Mail size={18} /> {noticesData.proposalsEmail}
            </a>
          </div>
          <div className="rounded-2xl bg-paper p-8">
            <p className="eyebrow text-brand">FORNECEDORES</p>
            <h2 className="display my-4 text-3xl">Consulta Pública em PDF</h2>
            <p className="mt-3 text-sm text-muted">
              Os documentos completos de referência, cotações prévias e prazos estão disponíveis
              abaixo com filtro por projeto e status.
            </p>
            <p className="mt-4 text-xs font-semibold text-ink">
              CNPJ: 12.713.711/0001-92 |{' '}
              <a className="underline" href={resolveIvemHref('/transparencia.html')}>
                Portal da Transparência
              </a>
            </p>
          </div>
        </div>

        <div className="mb-8 grid gap-4 rounded-2xl border border-black/10 bg-paper p-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <label
              htmlFor="ivem-search"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink"
            >
              Buscar Edital
            </label>
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
              />
              <input
                id="ivem-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ex: Corrida, Rio Sem Parar, Serviços..."
                className="w-full rounded-xl border border-black/15 bg-white py-2.5 pr-4 pl-10 text-sm"
              />
            </div>
          </div>
          <div className="md:col-span-3">
            <label
              htmlFor="ivem-proj"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink"
            >
              Projeto
            </label>
            <select
              id="ivem-proj"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm"
            >
              <option value="Todos">Todos os projetos</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <label
              htmlFor="ivem-status"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink"
            >
              Status
            </label>
            <select
              id="ivem-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm"
            >
              <option value="Todos">Todos ({noticesData.items.length})</option>
              <option value="Abertos">Abertos</option>
              <option value="Encerrados">Encerrados</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((item) => {
            const isClosed =
              item.status === 'encerrado' ||
              (now !== null && now > new Date(item.dataLimite).getTime());
            const pdfUrl = resolveIvemAsset(`/uploads/editais/${item.pdf}`);
            const extraTermo = (item as { termo?: string }).termo;
            return (
              <details
                key={item.id}
                open
                className="rounded-2xl border border-black/10 bg-white p-6"
              >
                <summary className="flex flex-wrap items-center justify-between gap-4 font-bold text-ink">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-paper px-3 py-1 text-xs font-bold text-brand">
                      {item.categoria}
                    </span>
                    <span>{item.titulo}</span>
                  </div>
                  <span
                    className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase ${
                      isClosed
                        ? 'bg-red-100 text-red-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {isClosed ? 'Encerrado' : 'Aberto'}
                  </span>
                </summary>
                <div className="mt-5 border-t border-black/10 pt-5 text-sm text-muted">
                  {extraTermo && (
                    <p className="mb-2 text-xs font-semibold text-ink/80">{extraTermo}</p>
                  )}
                  <p className="mb-3">{item.descricao}</p>
                  <p className="mb-5 flex items-center gap-2 font-semibold text-ink">
                    <Calendar size={16} className="text-brand" />
                    Prazo final: {item.prazoLabel}
                  </p>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button compact"
                  >
                    Edital Completo (PDF) <ArrowDownToLine size={16} />
                  </a>
                </div>
              </details>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-muted">
              Nenhum edital encontrado para os filtros selecionados.
            </p>
          )}
        </div>
      </section>
      <WaveDivider bg="#ffffff" fill="#191b22" />
    </>
  );
}
