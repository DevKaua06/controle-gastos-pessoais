import { useCallback, useEffect, useRef, useState } from 'react'

interface AsyncState<T> {
  data: T | undefined
  error: unknown
  loading: boolean
}

/**
 * Executa `load` quando `key` muda e descarta respostas antigas (a última
 * chamada sempre vence). `reload` repete a busca com a mesma chave.
 */
export function useAsyncData<T>(key: string, load: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T> & { key: string | null; version: number }>({
    data: undefined,
    error: null,
    loading: true,
    key: null,
    version: 0,
  })
  const [version, setVersion] = useState(0)

  // `load` costuma ser uma função nova a cada render; a chave é quem decide
  // quando buscar de novo, então guardamos a versão mais recente numa ref.
  const loadRef = useRef(load)
  useEffect(() => {
    loadRef.current = load
  })

  useEffect(() => {
    let active = true
    loadRef.current().then(
      (data) => {
        if (active) setState({ data, error: null, loading: false, key, version })
      },
      (error: unknown) => {
        if (active) setState((current) => ({ ...current, error, loading: false, key, version }))
      },
    )
    return () => {
      active = false
    }
  }, [key, version])

  const reload = useCallback(() => setVersion((current) => current + 1), [])

  // Enquanto a resposta da chave/versão atual não chega, está carregando,
  // mas os dados anteriores continuam visíveis (evita piscar a tela).
  const loading = state.key !== key || state.version !== version || state.loading

  return { data: state.data, error: state.error, loading, reload }
}
