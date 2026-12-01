import instituto from '../data/content/instituto.json';
import projetos from '../data/content/projetos.json';
import captacao from '../data/content/captacao.json';
import { PageHero, WaveDivider } from '../components/UI';
import { resolveIvemAsset, resolveIvemHref } from '../utils/paths';

const content = { instituto, projetos, captacao };
type Block = { tag: string; text: string; href?: string; src?: string };

function TextBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.tag === 'img') return null;
        if (b.tag === 'h2')
          return (
            <h2 className="display mb-5 mt-8 text-3xl first:mt-0 md:text-4xl" key={i}>
              {b.text}
            </h2>
          );
        if (b.tag === 'h3')
          return (
            <h3 className="mb-3 mt-8 text-xl font-bold" key={i}>
              {b.text}
            </h3>
          );
        if (b.tag === 'li')
          return (
            <ul className="my-2 list-inside list-disc text-muted" key={i}>
              <li>{b.text}</li>
            </ul>
          );
        if (b.tag === 'a')
          return (
            <a className="text-link my-5" key={i} href={resolveIvemHref(b.href || '')}>
              {b.text} ↗
            </a>
          );
        return (
          <p key={i} className="mb-5 leading-relaxed text-muted">
            {b.text}
          </p>
        );
      })}
    </>
  );
}

export function Institutional({ name }: { name: 'instituto' | 'projetos' | 'captacao' }) {
  const page = content[name];
  const lastIsPaper = (page.sections.length - 1) % 2 === 1;
  return (
    <>
      <PageHero title={page.heading} intro={page.intro} into="#ffffff" />
      {page.sections.map((section, index) => {
        const img = section.blocks.find((b) => b.tag === 'img') as Block | undefined;
        const isPaper = index % 2 === 1;
        const nextIsPaper = (index + 1) % 2 === 1;
        return (
          <div key={index}>
            <section
              id={section.id || undefined}
              className={`section-space ${isPaper ? 'bg-paper' : 'bg-white'}`}
            >
              <div
                className={`shell grid items-center gap-12 ${img ? 'lg:grid-cols-2' : 'max-w-4xl!'}`}
              >
                <div className={img && isPaper ? 'lg:order-2' : ''}>
                  <TextBlocks blocks={section.blocks} />
                </div>
                {img && (
                  <div className={`relative ${isPaper ? 'lg:order-1' : ''}`}>
                    <img
                      src={
                        img.src?.startsWith('http')
                          ? `${img.src}?auto=compress&cs=tinysrgb&w=1200`
                          : resolveIvemAsset(img.src || '')
                      }
                      alt={img.text}
                      className="aspect-[5/4] w-full rounded-tr-[80px] rounded-bl-3xl object-cover shadow-lg"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
              </div>
            </section>
            {index < page.sections.length - 1 && (
              <WaveDivider
                bg={isPaper ? '#f5f4f1' : '#ffffff'}
                fill={nextIsPaper ? '#f5f4f1' : '#ffffff'}
                accent={isPaper ? '#009fe3' : '#cb0615'}
              />
            )}
          </div>
        );
      })}
      <WaveDivider
        bg={lastIsPaper ? '#f5f4f1' : '#ffffff'}
        fill="#191b22"
        accent="#cb0615"
      />
    </>
  );
}
