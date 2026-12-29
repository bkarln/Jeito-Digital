export function useLocalStore<T>(key: string, fallback: T) {
  const state = useState<T>(`store:${key}`, () => fallback)

  onMounted(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw) state.value = JSON.parse(raw) as T
    } catch {
      state.value = fallback
    }
  })

  function save(value: T) {
    state.value = value
    if (import.meta.client) {
      localStorage.setItem(key, JSON.stringify(value))
    }
  }

  return { state, save }
}
