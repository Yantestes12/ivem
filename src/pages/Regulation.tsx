import { ArrowLeft } from 'lucide-react';
import { PageHero, WaveDivider } from '../components/UI';
import regulation from '../data/regulation.json';
import { resolveIvemHref } from '../utils/paths';

type Block = { type: string; text: string };

function RegulationText({ blocks }: { blocks: Block[] }) {
  const groups: { type: string; texts: string[] }[] = [];
  for (const block of blocks) {
    const previous = groups.at(-1);
    if (block.type === 'item' && previous?.type === 'item') previous.texts.push(block.text);
    else groups.push({ type: block.type, texts: [block.text] });
  }
  return groups.map((group, index) =>
    group.type === 'item' ? (
      <ul key={index} className="list-disc space-y-3 pl-6 marker:text-brand">
        {group.texts.map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>
    ) : (
      <p key={index}>{group.texts[0]}</p>
    ),
  );
}

export function Regulation() {
  return (
    <>
      <PageHero title={regulation.title} intro="Regulamento para campanhas institucionais" />
      <div className="shell section-space">
        <a
          className="text-link mb-10"
          href={resolveIvemHref('/transparencia.html#regulamento-campanhas')}
        >
          <ArrowLeft size={18} /> Voltar para Transparência
        </a>
        <div className="grid items-start gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
          <aside className="rounded-2xl bg-paper p-6 lg:sticky lg:top-28">
            <h2 id="sumario-regulamento" className="mb-5 text-lg font-bold">
              Neste regulamento
            </h2>
            <nav
              aria-labelledby="sumario-regulamento"
              className="lg:max-h-[65vh] lg:overflow-y-auto"
            >
              <ol className="space-y-3">
                {regulation.sections
                  .filter((s) => /^\d+\.$/.test(s.number))
                  .map((section) => (
                    <li key={section.id}>
                      <a
                        className="flex gap-3 text-sm hover:text-brand hover:underline"
                        href={`#${section.id}`}
                      >
                        <span className="font-bold text-brand">{section.number}</span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
              </ol>
            </nav>
          </aside>
          <div className="min-w-0">
            <article aria-label="Texto integral do regulamento" className="space-y-10">
              {regulation.sections.map((section) => {
                const Heading = /^\d+\.$/.test(section.number) ? 'h2' : 'h3';
                return (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-titulo`}
                    className="border-b border-black/10 pb-10 last:border-0"
                  >
                    <Heading
                      id={`${section.id}-titulo`}
                      className="mb-5 text-xl font-bold leading-snug md:text-2xl"
                    >
                      <span className="text-brand">{section.number}</span> {section.title}
                    </Heading>
                    <div className="space-y-5 leading-relaxed text-muted">
                      <RegulationText blocks={section.blocks} />
                    </div>
                  </section>
                );
              })}
            </article>
          </div>
        </div>
      </div>
      <WaveDivider bg="#ffffff" fill="#191b22" />
    </>
  );
}
