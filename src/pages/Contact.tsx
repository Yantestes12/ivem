import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PageHero, WaveDivider } from '../components/UI';
import { email } from '../data/site';
import { submitOuvidoriaManifestacao, type OuvidoriaSubmitResponse } from '../utils/ouvidoriaApi';
import { resolveIvemHref } from '../utils/paths';

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<OuvidoriaSubmitResponse | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const form = e.currentTarget;
    const data = new FormData(form);

    setSubmitting(true);
    const res = await submitOuvidoriaManifestacao({
      instituto: 'IVEM',
      canal: 'contato',
      nome: String(data.get('nome') || ''),
      email: String(data.get('email') || ''),
      telefone: String(data.get('telefone') || ''),
      perfil: String(data.get('tipo') || ''),
      assunto: String(data.get('assunto') || ''),
      tipo_manifestacao: 'Indagação',
      mensagem: String(data.get('mensagem') || ''),
      website_hp: String(data.get('website_hp') || ''),
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Não foi possível enviar sua mensagem agora.');
      return;
    }

    setReceipt(res);
    form.reset();
  }

  return (
    <>
      <PageHero
        title="Contato Institucional"
        intro="Fale com a equipe do Instituto IVEM sobre parcerias, projetos, atendimento institucional e informações gerais."
      />
      <section className="shell section-space grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow border-l-[3px] border-brand pl-3 text-brand">FALE CONOSCO</p>
          <h2 className="display mt-3 mb-6 text-4xl">Envie sua mensagem</h2>

          {receipt?.ok ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-7 text-ink"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-emerald-950">
                    Mensagem recebida pelo Instituto IVEM
                  </h3>
                  <p className="mt-1 text-sm text-emerald-900/85">
                    Sua mensagem foi registrada sob o protocolo{' '}
                    <strong className="font-mono">{receipt.protocolo}</strong> e encaminhada à nossa
                    equipe de atendimento.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-5 text-sm font-bold text-brand underline underline-offset-4"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              <div className="hidden" aria-hidden="true">
                <label>
                  Não preencha
                  <input name="website_hp" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label>
                Nome completo *
                <input name="nome" autoComplete="name" required minLength={2} maxLength={150} />
              </label>
              <label>
                E-mail *
                <input name="email" type="email" autoComplete="email" required maxLength={254} />
              </label>
              <label>
                Telefone / WhatsApp
                <input name="telefone" type="tel" autoComplete="tel" maxLength={40} />
              </label>
              <label>
                Perfil
                <select name="tipo" defaultValue="">
                  <option value="">Selecione</option>
                  <option value="Pessoa física">Pessoa física</option>
                  <option value="Empresa">Empresa</option>
                  <option value="Órgão público">Órgão público</option>
                  <option value="ONG / Instituição social">ONG / Instituição social</option>
                </select>
              </label>
              <label className="sm:col-span-2">
                Assunto *<input name="assunto" required maxLength={150} />
              </label>
              <label className="sm:col-span-2">
                Mensagem *
                <textarea name="mensagem" rows={6} required minLength={8} maxLength={3000} />
              </label>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 sm:col-span-2"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-brand" />
                  <span>{error}</span>
                </div>
              )}

              <button
                className="button justify-center sm:col-span-2"
                type="submit"
                disabled={submitting}
              >
                {submitting ? 'Enviando mensagem...' : 'Enviar mensagem'}
                <Send size={17} />
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-6 self-start">
          <div className="rounded-2xl bg-paper p-8 md:p-10">
            <p className="eyebrow text-brand">CANAIS OFICIAIS</p>
            <h2 className="display my-4 text-3xl">Sede e atendimento</h2>

            <div className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 shrink-0 text-brand" size={19} />
                <div>
                  <strong className="block text-ink">Atendimento institucional</strong>
                  <a className="break-all text-muted underline hover:text-brand" href={`mailto:${email}`}>
                    {email}
                  </a>
                  <span className="mt-1 block text-xs text-muted">
                    Contratações e editais: institutoivemcontratacao@gmail.com
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 shrink-0 text-brand" size={19} />
                <div>
                  <strong className="block text-ink">Telefones da sede</strong>
                  <span className="text-muted">(22) 99724-2826 e (22) 9909-9578</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-brand" size={19} />
                <div>
                  <strong className="block text-ink">Endereço</strong>
                  <span className="text-muted">
                    Rua José Francisco Sanguedo, nº 98, Centro
                    <br />
                    Campos dos Goytacazes, RJ, CEP 28010-290
                    <br />
                    CNPJ 12.713.711/0001-92
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-7">
            <p className="eyebrow text-brand">CANAL DEDICADO</p>
            <h3 className="mt-2 text-xl font-bold text-ink">Precisa registrar protocolo na Ouvidoria?</h3>
            <p className="mt-2 text-sm text-muted">
              Para registrar elogios, sugestões, reclamações ou denúncias formais e consultar
              protocolos emitidos, utilize nossa Ouvidoria Institucional.
            </p>
            <a className="text-link mt-4" href={resolveIvemHref('/ouvidoria.html')}>
              Acessar Ouvidoria Institucional <ArrowUpRight size={17} />
            </a>
          </div>
        </aside>
      </section>
      <WaveDivider bg="#ffffff" fill="#191b22" />
    </>
  );
}
