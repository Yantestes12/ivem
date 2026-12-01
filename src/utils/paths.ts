export function getIvemBase(): string {
  const envBase = (
    (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL || '/'
  ).replace(/\/+$/, '');
  if (envBase) return envBase;
  if (typeof window !== 'undefined' && /^\/ivem(?=\/|$)/i.test(window.location.pathname)) {
    return '/ivem';
  }
  return '';
}

export function normalizeIvemPath(rawPathname: string): string {
  const clean = String(rawPathname || '/')
    .replace(/^\/ivem(?=\/|$)/i, '')
    .split('?')[0]
    .split('#')[0];
  if (!clean || clean === '/' || clean === '/index' || clean === '/index.html') return '/';
  if (clean === '/editais' || clean === '/editais.php' || clean === '/editais.html')
    return '/editais.html';
  if (clean === '/ouvidoria' || clean === '/ouvidoria.php' || clean === '/ouvidoria.html')
    return '/ouvidoria.html';
  if (clean === '/artigos' || clean === '/artigos.html') return '/artigos.html';
  if (clean.endsWith('.html')) return clean;
  return `${clean.replace(/\/+$/, '')}.html`;
}

function decodeURIComponentSafe(seg: string): string {
  try {
    return decodeURIComponent(seg);
  } catch {
    return seg;
  }
}

export function encodePublicSegments(relPath: string): string {
  return String(relPath || '')
    .split('/')
    .map((part, i) => (i === 0 && part === '' ? '' : encodeURIComponent(decodeURIComponentSafe(part))))
    .join('/');
}

export function resolveIvemAsset(relPath: string): string {
  const raw = String(relPath || '');
  if (!raw || /^(?:https?:|mailto:|tel:|data:|#)/i.test(raw)) return raw;
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  const encoded = encodePublicSegments(normalized);
  const base = getIvemBase();
  return base && !encoded.startsWith(`${base}/`) ? `${base}${encoded}` : encoded;
}

export function resolveIvemHref(rawHref: string): string {
  const raw = String(rawHref || '');
  if (!raw || /^(?:https?:|mailto:|tel:|data:|#)/i.test(raw)) return raw;
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  const base = getIvemBase();
  return base && !normalized.startsWith(`${base}/`) ? `${base}${normalized}` : normalized;
}
