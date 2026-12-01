import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PageHero, WaveDivider } from '../components/UI';
import { email } from '../data/site';
import {
  fetchOuvidoriaProtocolo,
  submitOuvidoriaManifestacao,
  type OuvidoriaProtocoloLookup,
  type OuvidoriaSubmitResponse,
  type TipoManifestacao,
} from '../utils/ouvidoriaApi';
import { resolveIvemHref } from '../utils/paths';

const TIPOS_MANIFESTACAO: { value: TipoManifestacao; desc: string }[] = [
  { value: 'Indagação', desc: 'Dúvidas sobre projetos, inscrições, núcleos ou funcionamento' },
  { value: 'Sugestão', desc: 'Ideias e propostas de melhoria para ações e atendimentos' },
  { value: 'Elogio', desc: 'Reconhecimento a equipes, professores, eventos ou unidades' },
  { value: 'Reclamação', desc: 'Relato de insatisfação sobre atendimento, estrutura ou serviço' },
  { value: 'Denúncia', desc: 'Comunicação formal de irregularidade ou descumprimento de normas' },
];

function formatDateBr(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

export function Ouvidoria() {
  const [tipo, setTipo] = useState<TipoManifestacao>('Indagação');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [receipt, setReceipt] = useState<OuvidoriaSubmitResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const [protocolQuery, setProtocolQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [lookupResult, setLookupResult] = useState<OuvidoriaProtocoloLookup | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError('');
    const form = e.currentTarget;
    const data = new FormData(form);

    setSubmitting(true);
    const res = await submitOuvidoriaManifestacao({
      instituto: 'IVEM',
      canal: 'ouvidoria',
      nome: String(data.get('nome') || ''),
      email: String(data.get('email') || ''),
      telefone: String(data.get('telefone') || ''),
      cidade: String(data.get('cidade') || ''),
      perfil: String(data.get('perfil') || ''),
      assunto: String(data.get('assunto') || ''),
      tipo_manifestacao: tipo,
      mensagem: String(data.get('mensagem') || ''),
      website_hp: String(data.get('website_hp') || ''),
    });
    setSubmitting(false);

    if (!res.ok) {
      setSubmitError(res.error || 'Não foi possível concluir o envio. Verifique os dados.');
      return;
    }

    setReceipt(res);
    if (res.protocolo) {
      setProtocolQuery(res.protocolo);
    }
    form.reset();
  }

  async function handleLookup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSearching(true);
    setLookupResult(null);
    const result = await fetchOuvidoriaProtocolo(protocolQuery);
    setLookupResult(result);
    setSearching(false);
  }

  function copyProtocol(code: string) {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    });
  }

  return (
    <>
      <PageHero
        title="Ouvidoria Institucional"
        intro="Canal direto para registrar dúvidas, sugestões, elogios, reclamações ou denúncias com número de protocolo e resposta acompanhada pela equipe do Instituto IVEM."
      />

      <section className="shell section-space grid items-start gap-12 lg:grid-cols-[1.35fr_0.95fr]">
        <div>
          <p className="eyebrow border-l-[3px] border-brand pl-3 text-brand">
            REGISTRO DE MANIFESTAÇÃO
          </p>
          <h2 className="display mt-3 mb-3 text-4xl">Envie sua manifestação</h2>
          <p className="mb-8 text-sm text-muted">
            Todas as solicitações registradas neste formulário geram protocolo imediato e são
            encaminhadas ao setor responsável do Instituto Viver em Movimento para análise e
            resposta por e-mail.
          </p>

          {receipt?.ok && receipt.protocolo ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-7 text-ink"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={24} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold text-emerald-950">
                    Manifestação registrada com sucesso
                  </h3>
                  <p className="mt-1 text-sm text-emerald-900/85">
                    Guarde o número de protocolo abaixo para consultar o andamento ou a resposta
                    oficial a qualquer momento nesta página.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-300 bg-white px-4 py-3.5">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                        Protocolo Oficial
                      </span>
                      <strong className="font-mono text-lg font-bold text-ink">
                        {receipt.protocolo}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyProtocol(receipt.protocolo || '')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-black/12 bg-paper px-3.5 py-2 text-xs font-bold text-ink transition hover:border-brand hover:text-brand"
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      {copied ? 'Copiado' : 'Copiar protocolo'}
                    </button>
                  </div>

                  <p className="mt-4 text-xs text-emerald-900/80">
                    Categoria: <strong>{receipt.tipo_manifestacao}</strong> | Status inicial:{' '}
                    <strong>{receipt.status || 'Pendente'}</strong>
                  </p>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-6 text-sm font-bold text-brand underline underline-offset-4"
                  >
                    Registrar nova manifestação
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div className="hidden" aria-hidden="true">
                <label>
                  Não preencha este campo
                  <input name="website_hp" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="sm:col-span-2">
                <span className="block text-sm font-semibold text-ink">
                  Tipo de manifestação *
                </span>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-5">
                  {TIPOS_MANIFESTACAO.map((item) => {
                    const active = tipo === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTipo(item.value)}
                        className={`rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition ${
                          active
                            ? 'border-brand bg-brand text-white shadow-xs'
                            : 'border-black/12 bg-white text-ink hover:border-brand hover:text-brand'
                        }`}
                      >
                        {item.value}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-muted">
                  {TIPOS_MANIFESTACAO.find((t) => t.value === tipo)?.desc}
                </p>
              </div>

              <label>
                Nome completo *
                <input name="nome" autoComplete="name" required minLength={2} maxLength={150} />
              </label>

              <label>
                E-mail para resposta *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="seuemail@exemplo.com"
                />
              </label>

              <label>
                Telefone / WhatsApp
                <input
                  name="telefone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  placeholder="(22) 99999-9999"
                />
              </label>

              <label>
                Município ou núcleo
                <input
                  name="cidade"
                  maxLength={100}
                  placeholder="Ex: Campos dos Goytacazes, Rio de Janeiro..."
                />
              </label>

              <label>
                Relação com o Instituto
                <select name="perfil" defaultValue="">
                  <option value="">Selecione (opcional)</option>
                  <option value="Participante / Aluno">Participante / Aluno</option>
                  <option value="Responsável familiar">Responsável familiar</option>
                  <option value="Morador da comunidade">Morador da comunidade</option>
                  <option value="Fornecedor / Parceiro">Fornecedor / Parceiro</option>
                  <option value="Órgão público">Órgão público</option>
                </select>
              </label>

              <label>
                Assunto *
                <input
                  name="assunto"
                  required
                  maxLength={150}
                  placeholder="Resumo objetivo da sua manifestação"
                />
              </label>

              <label className="sm:col-span-2">
                Descrição detalhada *
                <textarea
                  name="mensagem"
                  rows={6}
                  required
                  minLength={8}
                  maxLength={4000}
                  placeholder="Descreva sua solicitação com o máximo de informações relevantes (projeto, data, local ou núcleo, se aplicável)."
                />
              </label>

              <label className="flex items-start gap-3 text-xs font-normal text-muted sm:col-span-2">
                <input
                  type="checkbox"
                  name="lgpd"
                  required
                  className="mt-1 h-4 w-4 shrink-0 rounded border-black/25 accent-brand"
                />
                <span>
                  Concordo com o tratamento dos dados informados exclusivamente para análise,
                  registro de protocolo e retorno desta manifestação, conforme a Lei Geral de
                  Proteção de Dados (Lei nº 13.709/2018) e os{' '}
                  <a className="font-semibold text-brand underline" href={resolveIvemHref('/privacidade.html')}>
                    Termos de Privacidade do IVEM
                  </a>
                  .
                </span>
              </label>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 sm:col-span-2"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-brand" />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                className="button justify-center sm:col-span-2"
                type="submit"
                disabled={submitting}
              >
                {submitting ? 'Registrando protocolo...' : 'Registrar manifestação na Ouvidoria'}
                <Send size={17} />
              </button>
            </form>
          )}
        </div>

        {/* Coluna lateral: Consulta de protocolo + Canais oficiais */}
        <aside className="space-y-6 lg:sticky lg:top-28">
          <div className="rounded-2xl border border-black/10 bg-paper p-7">
            <p className="eyebrow text-brand">ACOMPANHAMENTO</p>
            <h2 className="display mt-2 text-3xl">Consultar protocolo</h2>
            <p className="mt-2 text-sm text-muted">
              Já registrou uma manifestação? Informe o protocolo recebido para verificar o status e
              a resposta emitida pela equipe.
            </p>

            <form onSubmit={handleLookup} className="mt-5 space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-ink">
                Número do protocolo
                <input
                  value={protocolQuery}
                  onChange={(e) => setProtocolQuery(e.target.value)}
                  placeholder="Ex: IVEM-20261201-A1B2C3"
                  maxLength={32}
                  className="font-mono uppercase"
                />
              </label>
              <button
                type="submit"
                disabled={searching}
                className="button compact w-full justify-center py-3!"
              >
                <Search size={15} />
                {searching ? 'Consultando...' : 'Consultar andamento'}
              </button>
            </form>

            {lookupResult && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-xl border p-4 text-sm ${
                  lookupResult.ok
                    ? 'border-black/10 bg-white text-ink'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {lookupResult.ok ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="font-mono text-xs">{lookupResult.protocolo}</strong>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          lookupResult.status === 'Atendida'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        <Clock size={12} />
                        {lookupResult.status || 'Pendente'}
                      </span>
                    </div>
                    <p className="text-xs text-muted">
                      Tipo: <strong className="text-ink">{lookupResult.tipo_manifestacao}</strong>
                      {lookupResult.created_at
                        ? ` | Registrado em ${formatDateBr(lookupResult.created_at)}`
                        : ''}
                    </p>
                    {lookupResult.resposta_oficial ? (
                      <div className="mt-3 rounded-lg bg-paper p-3 text-xs leading-relaxed text-ink">
                        <strong className="block text-brand">Resposta da Ouvidoria:</strong>
                        <p className="mt-1 whitespace-pre-line">{lookupResult.resposta_oficial}</p>
                      </div>
                    ) : (
                      <p className="text-xs text-muted">
                        Sua manifestação encontra-se em análise pela equipe responsável. Assim que
                        respondida, o parecer também será enviado ao seu e-mail.
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs font-medium">{lookupResult.error}</p>
                )}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
              <ShieldCheck size={20} className="text-brand" /> Compromisso e transparência
            </h3>
            <p className="mt-2 text-sm text-muted">
              A Ouvidoria atua em conformidade com o Marco Regulatório das Organizações da Sociedade
              Civil (Lei nº 13.019/2014) e com a LGPD.
            </p>
            <div className="mt-5 space-y-3 border-t border-black/8 pt-4 text-xs text-muted">
              <div className="flex items-start gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-brand" />
                <div>
                  <strong className="block text-ink">E-mail Institucional e DPO (LGPD)</strong>
                  <a className="underline hover:text-brand" href={`mailto:${email}`}>
                    {email}
                  </a>
                  {' | '}
                  <a className="underline hover:text-brand" href="mailto:ivemcomunic@gmail.com">
                    ivemcomunic@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
                <div>
                  <strong className="block text-ink">Atendimento Presencial na Sede</strong>
                  Rua José Francisco Sanguedo, nº 98, Centro, Campos dos Goytacazes, RJ, CEP
                  28010-290
                </div>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <WaveDivider bg="#ffffff" fill="#191b22" />
    </>
  );
}
