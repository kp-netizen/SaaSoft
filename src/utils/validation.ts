import type { AccountType } from '../types/account'
import { LIMITS, ERROR_MESSAGES } from '../constants'

export interface AccountValidationErrors {
  label: string
  type: string
  login: string
  password: string
}

export function validateAccount(params: {
  labelStr: string
  type: AccountType
  login: string
  password: string
}): AccountValidationErrors {
  const { labelStr, type, login, password } = params
  const errors: AccountValidationErrors = {
    label: '',
    type: '',
    login: '',
    password: '',
  }

  if (labelStr.length > LIMITS.LABEL_MAX_LENGTH) {
    errors.label = ERROR_MESSAGES.LABEL_MAX
  }

  if (!type) {
    errors.type = ERROR_MESSAGES.TYPE_REQUIRED
  }

  if (login.trim()) {
    if (login.length > LIMITS.LOGIN_MAX_LENGTH) {
      errors.login = ERROR_MESSAGES.LOGIN_MAX
    }
  } else {
    errors.login = ERROR_MESSAGES.LOGIN_REQUIRED
  }

  if (type === 'Local') {
    if (!password.trim()) {
      errors.password = ERROR_MESSAGES.PASSWORD_REQUIRED
    } else if (password.length > LIMITS.PASSWORD_MAX_LENGTH) {
      errors.password = ERROR_MESSAGES.PASSWORD_MAX
    }
  }

  return errors
}

export function hasValidationErrors(errors: AccountValidationErrors): boolean {
  return !!(errors.label || errors.type || errors.login || errors.password)
}
