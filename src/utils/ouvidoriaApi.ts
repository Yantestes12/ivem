export type TipoManifestacao =
  | 'Indagação'
  | 'Sugestão'
  | 'Reclamação'
  | 'Elogio'
  | 'Denúncia';

export interface OuvidoriaSubmitPayload {
  instituto?: string;
  canal: 'ouvidoria' | 'contato';
  nome: string;
  email: string;
  telefone?: string;
  cidade?: string;
  perfil?: string;
  assunto?: string;
  tipo_manifestacao: TipoManifestacao;
  mensagem: string;
  website_hp?: string;
}

export interface OuvidoriaSubmitResponse {
  ok: boolean;
  protocolo?: string;
  instituto?: string;
  canal?: string;
  tipo_manifestacao?: TipoManifestacao;
  status?: string;
  created_at?: string;
  synced_integra?: boolean;
  message?: string;
  error?: string;
}

export interface OuvidoriaProtocoloLookup {
  ok: boolean;
  protocolo?: string;
  instituto?: string;
  tipo_manifestacao?: string;
  status?: string;
  created_at?: string;
  respondido_em?: string | null;
  resposta_oficial?: string | null;
  error?: string;
}

const FALLBACK_API_ORIGIN = 'https://synio.com.br';

function getCandidateApiBases(): string[] {
  if (typeof window === 'undefined') return [FALLBACK_API_ORIGIN];
  const origin = window.location.origin;
  if (origin === FALLBACK_API_ORIGIN) return [''];
  return ['', FALLBACK_API_ORIGIN];
}

export async function submitOuvidoriaManifestacao(
  payload: OuvidoriaSubmitPayload,
): Promise<OuvidoriaSubmitResponse> {
  const bases = getCandidateApiBases();
  let lastError = 'Não foi possível registrar sua solicitação no momento. Tente novamente.';

  for (const base of bases) {
    try {
      const res = await fetch(`${base}/api/public/ouvidoria`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instituto: 'IVEM',
          ...payload,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        continue;
      }
      const data = (await res.json()) as OuvidoriaSubmitResponse;
      if (res.ok && data.ok) {
        return data;
      }
      if (res.status === 400 || res.status === 429) {
        return {
          ok: false,
          error: data.error || lastError,
        };
      }
      if (data.error) {
        lastError = data.error;
      }
    } catch {
      /* Try next endpoint base if available */
    }
  }

  return { ok: false, error: lastError };
}

export async function fetchOuvidoriaProtocolo(
  protocolo: string,
): Promise<OuvidoriaProtocoloLookup> {
  const clean = protocolo.trim().toUpperCase();
  if (!clean) {
    return { ok: false, error: 'Informe o código do protocolo para consultar.' };
  }

  const bases = getCandidateApiBases();
  let lastError = 'Protocolo não localizado. Confira o código informado.';

  for (const base of bases) {
    try {
      const res = await fetch(
        `${base}/api/public/ouvidoria/protocolo/${encodeURIComponent(clean)}`,
        {
          headers: { Accept: 'application/json' },
        },
      );
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        continue;
      }
      const data = (await res.json()) as OuvidoriaProtocoloLookup;
      if (res.ok && data.ok) {
        return data;
      }
      if (res.status === 400 || res.status === 404 || res.status === 429) {
        return { ok: false, error: data.error || lastError };
      }
      if (data.error) {
        lastError = data.error;
      }
    } catch {
      /* Try next endpoint base if available */
    }
  }

  return { ok: false, error: lastError };
}
