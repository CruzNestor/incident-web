export interface LoginRequest {
  userName: string
  password: string
}

export interface LoginResponse {
  id: string
  userName: string
  token: string
  role: string
}

export interface User extends LoginResponse {
  firstName?: string
  lastName?: string
}