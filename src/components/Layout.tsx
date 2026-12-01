import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { email, navigation } from '../data/site';
import { normalizeIvemPath, resolveIvemAsset, resolveIvemHref } from '../utils/paths';

export function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a className="brand" href={resolveIvemHref('/index.html')} aria-label="IVEM, página inicial">
      {!dark ? (
        <img
          src={resolveIvemAsset('/img/logo-ivem.png')}
          alt=""
          width={60}
          height={52}
          className="brand-mark"
        />
      ) : (
        <span>IVEM</span>
      )}
      <small className={dark ? 'text-white/80' : 'text-ink'}>
        INSTITUTO VIVER
        <br />
        EM MOVIMENTO
      </small>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const normalizedPath = normalizeIvemPath(
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-white/95 backdrop-blur-md">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="shell flex min-h-20 items-center justify-between gap-2.5 sm:min-h-24 sm:gap-4">
        <Brand />
        <nav
          id="navigation"
          aria-label="Principal"
          className={`main-nav ${open ? 'is-open' : ''}`}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
        >
          {navigation.map(([label, href]) => {
            const isActive =
              normalizedPath === href ||
              (label === 'Home' && normalizedPath === '/') ||
              (label === 'Artigos' && normalizedPath.startsWith('/artigos'));
            return (
              <a
                key={href}
                href={resolveIvemHref(href)}
                aria-current={isActive ? 'page' : undefined}
              >
                {label}
              </a>
            );
          })}
          <a className="text-brand xl:hidden" href={resolveIvemHref('/cadastrese.html')}>
            Cadastre-se ↗
          </a>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3 xl:ml-0">
          <a
            className="button compact whitespace-nowrap px-3! py-2.5! text-xs sm:px-4! sm:py-3!"
            href={resolveIvemHref('/cadastrese.html')}
          >
            Cadastre-se <ArrowUpRight size={14} className="shrink-0" />
          </a>
          <button
            ref={toggle}
            className="menu-toggle icon-button shrink-0"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Brand dark />
          <p className="mt-6 max-w-sm text-sm text-white/65">
            Instituto Viver em Movimento: projetos e eventos esportivos gratuitos para comunidades
            em todo o estado do Rio de Janeiro.
          </p>
        </div>
        <div>
          <h2 className="eyebrow mb-5 text-white/50">Navegação</h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {navigation.slice(1).map(([label, href]) => (
              <a className="hover:underline" key={href} href={resolveIvemHref(href)}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="eyebrow mb-5 text-white/50">Atendimento e Sede</h2>
          <a className="break-all text-sm underline underline-offset-4" href={`mailto:${email}`}>
            {email}
          </a>
          <p className="mt-3 text-xs leading-6 text-white/75">
            Rua José Francisco Sanguedo, nº 98, Centro
            <br />
            Campos dos Goytacazes, RJ, CEP 28010-290
            <br />
            CNPJ: 12.713.711/0001-92
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs">
            <a
              className="text-white/80 underline hover:text-white"
              href={resolveIvemHref('/ouvidoria.html')}
            >
              Ouvidoria
            </a>
            <a
              className="text-white/80 underline hover:text-white"
              href={resolveIvemHref('/privacidade.html')}
            >
              Termos de Privacidade
            </a>
            <a
              className="text-white/80 underline hover:text-white"
              href={resolveIvemHref('/regulamento-campanhas.html')}
            >
              Regulamento
            </a>
          </div>
        </div>
      </div>
      <div className="shell flex flex-wrap justify-between gap-3 border-t border-white/15 py-6 text-xs text-white/50">
        <span>© {new Date().getFullYear()} Instituto IVEM.</span>
        <span>Instituto Viver em Movimento | CNPJ 12.713.711/0001-92</span>
      </div>
    </footer>
  );
}
