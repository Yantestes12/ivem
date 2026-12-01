import { GraduationCap, Truck, ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/UI';
import { enrollment } from '../data/site';

export function Registration() {
  return (
    <>
      <PageHero
        title="Seu próximo movimento começa aqui."
        intro="Portal de cadastro do Instituto IVEM. Escolha o seu perfil."
      />
      <section className="shell section-space grid gap-6 md:grid-cols-2">
        <article className="rounded-tr-[60px] bg-brand p-10 text-white">
          <GraduationCap size={40} />
          <h2 className="display my-6 text-4xl">Sou aluno</h2>
          <p className="mb-8 text-white/85">
            Acesse o sistema para realizar sua matrícula. O cadastro é feito na plataforma do
            Instituto.
          </p>
          <a className="button light" href={enrollment}>
            Acessar sistema de matrícula <ArrowUpRight size={18} />
          </a>
        </article>
        <article className="rounded-tr-[60px] border border-black/10 p-10">
          <Truck size={40} className="text-muted" />
          <h2 className="display my-6 text-4xl">Sou fornecedor</h2>
          <p className="text-muted">O cadastro de fornecedores ainda não está disponível.</p>
          <span className="mt-8 inline-block rounded-full bg-paper px-5 py-3 text-sm">
            Em breve
          </span>
        </article>
      </section>
    </>
  );
}
