/** Типы учётных записей */
export const ACCOUNT_TYPE_LDAP = 'LDAP' as const
export const ACCOUNT_TYPE_LOCAL = 'Local' as const

export const ACCOUNT_TYPES = [ACCOUNT_TYPE_LDAP, ACCOUNT_TYPE_LOCAL] as const

/** Опции для select типа записи (label отображается в UI) */
export const ACCOUNT_TYPE_OPTIONS: ReadonlyArray<{ value: (typeof ACCOUNT_TYPES)[number]; label: string }> = [
  { value: ACCOUNT_TYPE_LDAP, label: 'LDAP' },
  { value: ACCOUNT_TYPE_LOCAL, label: 'Локальная' },
]

/** Ключи для localStorage */
export const STORAGE_KEYS = {
  ACCOUNTS: 'accounts-store',
} as const

/** Лимиты полей */
export const LIMITS = {
  LABEL_MAX_LENGTH: 50,
  LOGIN_MAX_LENGTH: 100,
  PASSWORD_MAX_LENGTH: 100,
} as const

/** Сообщения об ошибках валидации */
export const ERROR_MESSAGES = {
  LABEL_MAX: 'Максимум 50 символов',
  LOGIN_REQUIRED: 'Логин обязателен',
  LOGIN_MAX: 'Максимум 100 символов',
  TYPE_REQUIRED: 'Выберите тип',
  PASSWORD_REQUIRED: 'Пароль обязателен',
  PASSWORD_MAX: 'Максимум 100 символов',
} as const
