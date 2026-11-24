/**
 * Enriquecimento de dados dos clientes (Cadastro).
 *
 * Chama o hook de backend `enrich_client_data.js` (POST /backend/v1/enrich-client-data),
 * que processa os clientes pendentes em blocos de 20 e responde o resumo de cada bloco.
 * Este serviço encadeia os blocos até `has_more` ser falso e devolve o resumo somado.
 *
 * O backend só grava o que uma fonte confirma (ViaCEP/Nominatim). Cliente sem fonte
 * fica com address_status 'failed' e sai do pool, para o lote sempre terminar.
 */
import pb from '@/lib/pocketbase/client'

export interface EnrichmentSummary {
  total_clients: number
  total_processed: number
  total_enriched: number
  total_geocoded: number
  total_inconsistent: number
  total_failed: number
  duration_ms: number
}

/** Estado global de progresso, consultado pelo Cadastro. */
export interface EnrichmentState {
  inProgress: boolean
  done: number
  total: number
}

export interface EnrichmentOptions {
  /** 'all' percorre o pool inteiro; 'single' enriquece um cliente. */
  mode?: 'all' | 'single'
  clientId?: string
  /** Reprocessa registros que já têm status, ignorando o pool pendente. */
  force?: boolean
}

type Listener = (state: EnrichmentState) => void

let enrichmentState: EnrichmentState = { inProgress: false, done: 0, total: 0 }
const listeners = new Set<Listener>()

function setEnrichmentState(next: Partial<EnrichmentState>) {
  enrichmentState = { ...enrichmentState, ...next }
  listeners.forEach((fn) => fn(enrichmentState))
}

export function getIsEnrichmentInProgress(): boolean {
  return enrichmentState.inProgress
}

export function subscribeEnrichmentStatus(fn: Listener): () => void {
  listeners.add(fn)
  fn(enrichmentState)
  return () => {
    listeners.delete(fn)
  }
}

interface BackendChunk {
  total_processed?: number
  total_enriched?: number
  total_geocoded?: number
  total_failed?: number
  total_inconsistent?: number
  remaining?: number
  has_more?: boolean
  total_pool?: number
}

async function postChunk(body: Record<string, unknown>): Promise<BackendChunk> {
  return pb.send('/backend/v1/enrich-client-data', { method: 'POST', body })
}

/**
 * Processa todo o pool pendente, bloco por bloco, e devolve o resumo consolidado.
 * O laço é limitado para não rodar indefinidamente se o backend não sinalizar fim.
 */
export async function enrichClientData(
  options: EnrichmentOptions = {},
): Promise<EnrichmentSummary> {
  const mode = options.mode ?? 'all'
  const startedAt = Date.now()

  const total: EnrichmentSummary = {
    total_clients: 0,
    total_processed: 0,
    total_enriched: 0,
    total_geocoded: 0,
    total_inconsistent: 0,
    total_failed: 0,
    duration_ms: 0,
  }

  setEnrichmentState({ inProgress: true, done: 0, total: 0 })

  try {
    if (mode === 'single') {
      if (!options.clientId) {
        throw new Error('clientId é obrigatório no modo "single"')
      }
      const chunk = await postChunk({ mode: 'single', client_id: options.clientId })
      total.total_clients = 1
      total.total_processed = chunk.total_processed ?? 1
      total.total_enriched = chunk.total_enriched ?? 0
      total.total_geocoded = chunk.total_geocoded ?? 0
      total.total_inconsistent = chunk.total_inconsistent ?? 0
      total.total_failed = chunk.total_failed ?? 0
      setEnrichmentState({ done: 1, total: 1 })
      return { ...total, duration_ms: Date.now() - startedAt }
    }

    const force = options.force === true
    let guard = 0
    let offset = 0
    let hasMore = true

    while (hasMore && guard < 500) {
      guard += 1

      const body: Record<string, unknown> = { mode: 'all' }
      if (force) {
        body.force = true
        body.offset = offset
      }

      const chunk = await postChunk(body)

      total.total_processed += chunk.total_processed ?? 0
      total.total_enriched += chunk.total_enriched ?? 0
      total.total_geocoded += chunk.total_geocoded ?? 0
      total.total_inconsistent += chunk.total_inconsistent ?? 0
      total.total_failed += chunk.total_failed ?? 0

      if (!total.total_clients && typeof chunk.total_pool === 'number') {
        total.total_clients = chunk.total_pool
      }

      if (force) {
        offset += chunk.total_processed ?? 0
        const pool = chunk.total_pool ?? 0
        hasMore = (chunk.total_processed ?? 0) > 0 && offset < pool
      } else {
        hasMore = chunk.has_more === true
      }

      setEnrichmentState({
        done: total.total_processed,
        total: total.total_clients,
      })

      // Guarda contra backend que devolve has_more sem processar nada.
      if ((chunk.total_processed ?? 0) === 0 && hasMore) break
    }

    if (!total.total_clients) total.total_clients = total.total_processed

    return { ...total, duration_ms: Date.now() - startedAt }
  } finally {
    setEnrichmentState({ inProgress: false })
  }
}
