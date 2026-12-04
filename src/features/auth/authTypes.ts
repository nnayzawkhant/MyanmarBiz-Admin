export interface AuthUser {
  id: number
  name: string
  email: string
  phone: string | null
  status: string
  email_verified_at: string | null
  phone_verified_at: string | null
  created_at: string | null
  roles?: string[]
  permissions?: string[]
}

export interface LoginRequest {
  login: string
  password: string
  device_name: string
}

export interface LoginResponse {
  user: AuthUser
  token: string
}

export interface CurrentUserResponse {
  user: AuthUser
}
