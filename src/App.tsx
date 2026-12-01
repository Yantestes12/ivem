import { useEffect } from 'react';
import { Header, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { Institutional } from './pages/Institutional';
import { Gallery } from './pages/Gallery';
import { Ouvidoria } from './pages/Ouvidoria';
import { Contact } from './pages/Contact';
import { Documents, Notices } from './pages/Documents';
import { Registration } from './pages/Registration';
import { Regulation } from './pages/Regulation';
import { Privacy } from './pages/Privacy';
import {
  ArticlesIndex,
  ArticleListaConfirmados,
  ArticleCorridaEsporteSemParar,
  ArticleEsporteCidadania,
} from './pages/Articles';
import { PageHero, LinkButton } from './components/UI';
import content from './data/content';
import { normalizeIvemPath } from './utils/paths';

const pages: Record<string, React.ReactNode> = {
  '/': <Home />,
  '/index.html': <Home />,
  '/instituto.html': <Institutional name="instituto" />,
  '/projetos.html': <Institutional name="projetos" />,
  '/captacao.html': <Institutional name="captacao" />,
  '/galeria.html': <Gallery />,
  '/ouvidoria.html': <Ouvidoria />,
  '/contato.html': <Contact />,
  '/transparencia.html': <Documents />,
  '/editais.html': <Notices />,
  '/editais.php': <Notices />,
  '/artigos.html': <ArticlesIndex />,
  '/artigos/lista-confirmados-ja-esta-disponivel.html': <ArticleListaConfirmados />,
  '/artigos/corrida-caminhada-esporte-sem-parar.html': <ArticleCorridaEsporteSemParar />,
  '/artigos/esporte-cidadania-transformacao-social.html': <ArticleEsporteCidadania />,
  '/cadastrese.html': <Registration />,
  '/regulamento-campanhas.html': <Regulation />,
  '/regulamento.html': <Regulation />,
  '/privacidade.html': <Privacy />,
  '/termos_de_privacidade.html': <Privacy />,
};

export function App() {
  const path = normalizeIvemPath(
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const page = pages[path];
  useEffect(() => {
    const key = path === '/' ? 'index' : path.slice(1).split('.')[0];
    const data = content[key as keyof typeof content];
    document.title =
      data?.title ||
      (key === 'editais'
        ? 'Editais | Instituto IVEM'
        : key.startsWith('artigos')
          ? 'Artigos e Comunicados | Instituto IVEM'
          : key === 'privacidade' || key === 'termos_de_privacidade'
            ? 'Termos de Privacidade (LGPD) | Instituto IVEM'
            : key === 'regulamento-campanhas' || key === 'regulamento'
              ? 'Regulamento de Campanhas Institucionais | Instituto IVEM'
              : 'Página não encontrada | IVEM');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        (key === 'regulamento-campanhas' || key === 'regulamento'
          ? 'Regulamento geral de campanhas institucionais: participação, divulgação, brindes e proteção de dados.'
          : key === 'privacidade' || key === 'termos_de_privacidade'
            ? 'Termos de Privacidade e LGPD do Instituto Viver em Movimento (IVEM).'
            : data?.description) ||
          'Instituto Viver em Movimento. Esporte, inclusão e cidadania no Rio de Janeiro.',
      );
    if (location.hash) {
      try {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
      } catch {
        /* Ignore malformed fragments. */
      }
    }
  }, [path]);
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        {page || (
          <>
            <PageHero
              title="Página não encontrada"
              intro="Este caminho não faz parte do site do Instituto IVEM."
            />
            <div className="shell py-16">
              <LinkButton href="/index.html">Voltar ao início</LinkButton>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
