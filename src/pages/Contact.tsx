import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { PageHero } from '../components/UI';
import { email } from '../data/site';

export function Contact() {
  const [opened, setOpened] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Nome: ${data.get('nome')}\nE-mail: ${data.get('email')}\nSou: ${data.get('tipo')}\n\n${data.get('mensagem')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(String(data.get('assunto')))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return (
    <>
      <PageHero
        title="Vamos conversar?"
        intro="Fale com o Instituto IVEM e conheça formas de apoiar nossos projetos."
      />
      <section className="shell section-space grid gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="display mb-7 text-4xl">Envie sua mensagem</h2>
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <label>
              Nome completo *<input name="nome" autoComplete="name" required maxLength={150} />
            </label>
            <label>
              E-mail *
              <input name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
            <label>
              Assunto *<input name="assunto" required maxLength={150} />
            </label>
            <label>
              Sou
              <select name="tipo">
                <option value="">Selecione</option>
                <option>Pessoa física</option>
                <option>Empresa</option>
                <option>Órgão público</option>
                <option>ONG / Instituição social</option>
              </select>
            </label>
            <label className="sm:col-span-2">
              Mensagem *<textarea name="mensagem" rows={6} required maxLength={3000} />
            </label>
            <p className="text-sm text-muted sm:col-span-2">
              Ao continuar, seu aplicativo de e-mail será aberto com a mensagem preenchida. O envio
              é concluído por você no aplicativo.
            </p>
            <button className="button justify-center sm:col-span-2" type="submit">
              Abrir aplicativo de e-mail <ArrowUpRight size={18} />
            </button>
            {opened && (
              <p role="status" className="text-sm sm:col-span-2">
                A abertura do aplicativo foi solicitada. Se ele não abrir, escreva para{' '}
                <a className="underline" href={`mailto:${email}`}>
                  {email}
                </a>
                . Nenhuma mensagem foi enviada pelo site.
              </p>
            )}
          </form>
        </div>
        <aside className="self-start rounded-tr-[60px] bg-paper p-8 md:p-12">
          <p className="eyebrow text-brand">CONTATO IVEM</p>
          <h2 className="display my-6 text-4xl">Uma conversa pode iniciar um movimento.</h2>
          <div className="mt-8 flex items-start gap-3">
            <Mail className="shrink-0 text-brand" />
            <a className="break-all underline" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
          <div className="mt-6 flex gap-3">
            <MapPin className="shrink-0 text-brand" />
            <p>
              <strong>Sede:</strong> Rua José Francisco Sanguedo, nº 98, Centro
              <br />
              Campos dos Goytacazes - RJ · CEP 28010-290
              <br />
              <span className="text-muted">CNPJ 12.713.711/0001-92 · Contratações: institutoivemcontratacao@gmail.com</span>
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
