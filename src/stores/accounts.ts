import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Account } from '../types/account'
import { ACCOUNT_TYPE_LDAP, STORAGE_KEYS } from '../constants'

function emptyAccount(): Account {
  return {
    id: crypto.randomUUID(),
    labels: [],
    type: ACCOUNT_TYPE_LDAP,
    login: '',
    password: null,
  }
}

function parseAccounts(raw: string): Account[] {
  try {
    const data = JSON.parse(raw) as Account[]
    if (!Array.isArray(data)) return []
    return data.map((a) => ({ ...emptyAccount(), ...a }))
  } catch {
    return []
  }
}

export const useAccountsStore = defineStore('accounts', () => {
  const { data: accountsRef, load } = useLocalStorage<Account[]>({
    key: STORAGE_KEYS.ACCOUNTS,
    initial: [],
    parse: parseAccounts,
  })

  const accounts = accountsRef
  const hasAccounts = computed(() => accounts.value.length > 0)

  function addEmptyAccount() {
    accounts.value.push(emptyAccount())
  }

  function updateAccount(updated: Account) {
    const i = accounts.value.findIndex((a) => a.id === updated.id)
    if (i === -1) accounts.value.push(updated)
    else accounts.value.splice(i, 1, { ...updated })
  }

  function deleteAccount(id: string) {
    accounts.value = accounts.value.filter((a) => a.id !== id)
  }

  return {
    accounts,
    hasAccounts,
    load,
    addEmptyAccount,
    updateAccount,
    deleteAccount,
  }
})

export type { Account }
export type { AccountLabel } from '../types/account'
export type { AccountType } from '../types/account'
