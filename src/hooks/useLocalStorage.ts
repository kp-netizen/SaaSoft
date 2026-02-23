import { ref, watch } from 'vue'

export interface UseLocalStorageOptions<T> {
  key: string
  initial: T
  parse?: (raw: string) => T
  serialize?: (value: T) => string
}

const defaultParse = <T>(raw: string): T => JSON.parse(raw) as T
const defaultSerialize = (value: unknown): string => JSON.stringify(value)

/**
 * Хук для работы с localStorage: реактивное значение с автоматической синхронизацией.
 */
export function useLocalStorage<T>(options: UseLocalStorageOptions<T>) {
  const { key, initial, parse = defaultParse, serialize = defaultSerialize } = options

  function read(): T {
    try {
      const raw = globalThis.localStorage?.getItem(key)
      if (raw == null) return initial
      return parse(raw)
    } catch {
      return initial
    }
  }

  function write(value: T): void {
    try {
      globalThis.localStorage?.setItem(key, serialize(value))
    } catch {
      // ignore
    }
  }

  const data = ref<T>(initial) as { value: T }

  watch(
    data,
    (value) => write(value),
    { deep: true }
  )

  return {
    data,
    load: () => {
      data.value = read()
    },
  }
}
