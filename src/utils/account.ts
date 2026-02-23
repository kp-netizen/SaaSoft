import { ACCOUNT_TYPE_LOCAL } from '../constants'

export function isLocalAccount(type: string): boolean {
	return type === ACCOUNT_TYPE_LOCAL
}