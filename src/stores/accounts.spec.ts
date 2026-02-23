import { nextTick } from 'vue'
import { setActivePinia, createPinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { STORAGE_KEYS } from '../constants'
import { useAccountsStore, type Account } from './accounts'

const storageMock = (() => {
  let store: Record<string, string> = {}

  return {
    clear() {
      store = {}
    },
    getItem(key: string) {
      return store[key] ?? null
    },
    setItem(key: string, value: string) {
      store[key] = value
    },
    removeItem(key: string) {
      delete store[key]
    },
  }
})()

describe('accounts store', () => {
  beforeEach(() => {
    // @ts-expect-error jsdom window type
    global.localStorage = storageMock
    storageMock.clear()
    setActivePinia(createPinia())
  })

  it('adds empty account', () => {
    const store = useAccountsStore()
    expect(store.accounts).toHaveLength(0)

    store.addEmptyAccount()

    expect(store.accounts).toHaveLength(1)
    const acc = store.accounts[0]
    expect(acc.login).toBe('')
    expect(acc.type).toBe('LDAP')
    expect(acc.password).toBeNull()
  })

  it('updates account and persists to localStorage', async () => {
    const store = useAccountsStore()
    store.addEmptyAccount()
    const [original] = store.accounts

    const updated: Account = {
      ...original,
      login: 'test-login',
      type: 'Local',
      password: 'secret',
      labels: [{ text: 'админ' }],
    }

    store.updateAccount(updated)

    expect(store.accounts[0].login).toBe('test-login')
    await nextTick()
    const raw = global.localStorage.getItem(STORAGE_KEYS.ACCOUNTS)
    expect(raw).toBeTruthy()
  })

  it('loads from localStorage', async () => {
    const firstPinia = createPinia()
    setActivePinia(firstPinia)
    const store = useAccountsStore()
    store.addEmptyAccount()
    const [original] = store.accounts

    store.updateAccount({
      ...original,
      login: 'persisted',
    })
    await nextTick()

    const secondPinia = createPinia()
    setActivePinia(secondPinia)
    const newStore = useAccountsStore()

    expect(newStore.accounts).toHaveLength(0)
    newStore.load()

    expect(newStore.accounts).toHaveLength(1)
    expect(newStore.accounts[0].login).toBe('persisted')
  })
})

