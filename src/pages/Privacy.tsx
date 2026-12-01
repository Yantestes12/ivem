import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { PageHero, WaveDivider } from '../components/UI';
import { resolveIvemHref } from '../utils/paths';

const toc = [
  ['secao-1', '1. Identificação e Contato'],
  ['secao-2', '2. Dados Coletados'],
  ['secao-3', '3. Métodos de Coleta'],
  ['secao-4', '4. Dados Sensíveis'],
  ['secao-5', '5. Finalidade dos Dados'],
  ['secao-6', '6. Compartilhamento'],
  ['secao-7', '7. Armazenamento'],
  ['secao-8', '8. Direitos do Usuário'],
  ['secao-9', '9. Segurança dos Dados'],
] as const;

export function Privacy() {
  return (
    <>
      <PageHero
        title="Termos de Privacidade do IVEM"
        intro="Documento elaborado pela Equipe Técnica do Instituto Viver em Movimento em conformidade com a LGPD (Lei nº 13.709/2018) e o ECA."
      />
      <div className="shell section-space">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a className="text-link" href={resolveIvemHref('/transparencia.html')}>
            <ArrowLeft size={18} /> Voltar para Transparência
          </a>
          <span className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-bold text-brand">
            <ShieldCheck size={16} /> Versão 1.0, em vigor desde 28/08/2026
          </span>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
          <aside className="rounded-2xl bg-paper p-6 lg:sticky lg:top-28">
            <h2 id="toc-privacidade" className="mb-4 text-lg font-bold">
              Navegação do Documento
            </h2>
            <nav aria-labelledby="toc-privacidade">
              <ul className="space-y-2.5 text-sm">
                {toc.map(([id, label]) => (
                  <li key={id}>
                    <a className="block py-1 hover:text-brand hover:underline" href={`#${id}`}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 border-t border-black/10 pt-5 text-xs text-muted">
              <strong className="mb-1 block text-ink">Encarregado de Dados (DPO)</strong>
              <a className="underline hover:text-brand" href="mailto:ivemcomunic@gmail.com">
                ivemcomunic@gmail.com
              </a>
            </div>
          </aside>

          <article className="min-w-0 space-y-10 leading-relaxed text-muted">
            <section id="secao-1" className="rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">1. Identificação e Contato</h2>
              <p>
                <strong>Nome Empresarial:</strong> Instituto Viver em Movimento (IVEM)
              </p>
              <p>
                <strong>CNPJ:</strong> 12.713.711/0001-92
              </p>
              <p className="mt-2">
                <strong>Endereço:</strong> Rua José Francisco Sanguedo, nº 98, Centro, Campos dos
                Goytacazes, RJ, CEP 28010-290.
              </p>
              <p className="mt-2">
                <strong>Contato Geral e DPO:</strong>{' '}
                <a className="text-brand underline" href="mailto:contato@institutoivem.com.br">
                  contato@institutoivem.com.br
                </a>{' '}
                |{' '}
                <a className="text-brand underline" href="mailto:ivemcomunic@gmail.com">
                  ivemcomunic@gmail.com
                </a>
              </p>
            </section>

            <section id="secao-2" className="rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">2. Dados Coletados</h2>
              <p className="mb-6">
                Os dados coletados pela instituição são apenas aqueles necessários para a prestação
                de seus serviços, conforme órgãos regulatórios do setor e exigibilidade dos termos
                de fomento obtidos dos órgãos públicos.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  [
                    '2.1 Identificação e Responsável',
                    ['Nome Completo', 'Nome Social (Opcional)', 'CPF', 'Data de Nascimento', 'Gênero', 'Senha'],
                  ],
                  [
                    '2.2 Materiais e Uniformes',
                    ['Altura', 'Peso', 'Número do Calçado', 'Tamanho da Camisa', 'Tamanho da Bermuda'],
                  ],
                  [
                    '2.3 Dados Estatísticos',
                    ['Raça / Cor', 'UF e Cidade de Nascimento', 'Escolaridade', 'Renda Mensal Familiar'],
                  ],
                  [
                    '2.4 Localização e Contato',
                    ['CEP, Logradouro, Número e Complemento', 'Bairro, Cidade e UF', 'Telefone', 'E-mail de Contato'],
                  ],
                  [
                    '2.5 Dados de Saúde',
                    [
                      'Uso de medicamento contínuo',
                      'Alergia a medicamentos',
                      'Possui plano de saúde',
                      'Acompanhamento médico regular',
                      'Restrição médica para atividades físicas',
                      'Deficiência ou necessidade especial',
                      'Envio de laudos ou documentos',
                    ],
                  ],
                  ['2.6 Redes Sociais (Opcional)', ['Nome da Rede Social', 'Usuário ou Link de Perfil']],
                ].map(([sub, items]) => (
                  <div key={String(sub)} className="rounded-xl bg-paper p-5">
                    <h3 className="mb-2 text-sm font-bold text-ink">{sub}</h3>
                    <ul className="list-disc space-y-1 pl-5 text-xs">
                      {(items as string[]).map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <h3 className="mt-6 mb-2 text-lg font-bold text-ink">
                2.7 Dados Inerentes à Modalidade
              </h3>
              <ul className="list-disc space-y-2 pl-6 text-sm">
                <li>
                  Dados de tempo de trajeto, incluindo cálculos derivados (tempo médio, velocidade
                  média etc.).
                </li>
                <li>
                  Especificações adicionais de uniformes, materiais ou equipamentos inerentes à
                  modalidade esportiva.
                </li>
              </ul>
            </section>

            <section id="secao-3" className="rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">3. Métodos de Coleta</h2>
              <p>
                Os dados pessoais dos usuários são coletados através dos formulários disponíveis em{' '}
                <strong>institutoivem.com.br</strong> ou do parceiro credenciado{' '}
                <strong>plataformaintegra.com.br</strong>, bem como confirmados presencialmente nos
                locais das aulas e eventos para entrega de materiais e confirmação de identidade.
              </p>
            </section>

            <section id="secao-4" className="rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">4. Dados Sensíveis</h2>
              <div className="mb-4 rounded-xl border-l-4 border-brand bg-paper p-4 text-sm text-ink">
                <strong>Proteção de Menores e Dados de Saúde:</strong> Os dados de menores de idade
                incluem obrigatoriamente a identificação do responsável legal e são tratados em
                estrita observância ao ECA (Estatuto da Criança e do Adolescente).
              </div>
              <p>
                Os dados de saúde descritos no subitem 2.5 e demais dados sensíveis são tratados
                exclusivamente para segurança física em atendimento e cumprimento de obrigações
                legais e regulatórias conforme a ANPD e a LGPD.
              </p>
            </section>

            <section id="secao-5" className="space-y-3 rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">5. Finalidade dos Dados Coletados</h2>
              <p>
                <strong>5.1 Identificação:</strong> comprovação junto aos órgãos públicos concedentes
                (Ministério do Esporte, Educação, Saúde) e listas oficiais regulares e de reserva.
              </p>
              <p>
                <strong>5.2 Materiais:</strong> confecção e entrega de uniformes e kits esportivos.
              </p>
              <p>
                <strong>5.3 Estatísticos:</strong> indicadores sociais exigidos pelos termos de
                fomento.
              </p>
              <p>
                <strong>5.4 Localização e Contato:</strong> cobertura geográfica e notificações sobre
                projetos ou termos.
              </p>
              <p>
                <strong>5.5 Saúde:</strong> alerta imediato a equipes médicas e de emergência durante
                aulas e eventos.
              </p>
              <p>
                <strong>5.6 e 5.7 Redes Sociais e Modalidade:</strong> divulgação institucional e
                apuração de resultados em provas esportivas.
              </p>
            </section>

            <section id="secao-6" className="space-y-3 rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">6. Compartilhamento</h2>
              <p>
                Os dados podem ser compartilhados estritamente com os órgãos públicos concedentes dos
                termos de fomento para prestação de contas (conforme{' '}
                <a className="text-brand underline" href={resolveIvemHref('/transparencia.html')}>
                  Portal da Transparência
                </a>
                ), equipes instrutoras e prestadores médicos de emergência (SAMU e Corpo de
                Bombeiros), ou mediante ordem judicial.
              </p>
            </section>

            <section id="secao-7" className="rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">7. Armazenamento</h2>
              <p>
                Os dados são armazenados conforme exigência dos termos de fomento por período não
                inferior a <strong>10 (dez) anos</strong>, em servidores e serviços em nuvem seguros,
                além de arquivos físicos controlados na sede do Instituto.
              </p>
            </section>

            <section id="secao-8" className="rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">8. Direitos do Usuário</h2>
              <p className="mb-4">
                O titular pode exercer seus direitos de correção, anonimização, exclusão definitiva
                ou retirada de consentimento através da{' '}
                <a className="text-brand underline" href={resolveIvemHref('/ouvidoria.html')}>
                  Ouvidoria Institucional
                </a>
                , da{' '}
                <a className="text-brand underline" href={resolveIvemHref('/contato.html')}>
                  página de contato
                </a>{' '}
                ou pelo e-mail{' '}
                <a className="text-brand underline" href="mailto:ivemcomunic@gmail.com">
                  ivemcomunic@gmail.com
                </a>
                .
              </p>
            </section>

            <section id="secao-9" className="rounded-2xl border border-black/10 bg-white p-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                9. Segurança do Armazenamento dos Dados
              </h2>
              <p>
                Todas as senhas são armazenadas exclusivamente mediante criptografia padrão da
                indústria, com controle de acesso restrito a colaboradores autenticados pelo período
                estritamente necessário à execução dos projetos.
              </p>
            </section>
          </article>
        </div>
      </div>
      <WaveDivider bg="#ffffff" fill="#191b22" />
    </>
  );
}
