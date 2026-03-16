import { create } from "zustand"
import { AuthRepository } from "../Repositories/AuthRepository"
import type { LoginRequest, User } from "../Models/AuthModels"

interface AuthState {
  user: User | null
  loading: boolean
  login: (data: LoginRequest) => Promise<void>
  logout: () => void
}

const repository = AuthRepository();

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem("user") || "null"),
  loading: false,

  login: async (data: LoginRequest) => {
    set({ loading: true })
    try {
      const response = await repository.login(data)
      set({user: response, loading: false})

      localStorage.setItem("user", JSON.stringify(response))
      localStorage.setItem("token", response.token)
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  logout: () => {
    set({ user: null })
    localStorage.removeItem("user")
    localStorage.removeItem("token")
  }
}))