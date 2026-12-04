const TOKEN_STORAGE_KEY = 'myanmarbiz.admin.accessToken'

let accessToken = globalThis.localStorage?.getItem(TOKEN_STORAGE_KEY) ?? null

export const getAccessToken = (): string | null => accessToken

export const setAccessToken = (token: string): void => {
  globalThis.localStorage?.setItem(TOKEN_STORAGE_KEY, token)
  accessToken = token
}

export const clearAccessToken = (): void => {
  globalThis.localStorage?.removeItem(TOKEN_STORAGE_KEY)
  accessToken = null
}
