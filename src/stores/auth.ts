import { defineStore } from 'pinia'

type User = {
  email: string
}

type RegisteredUser = {
  email: string
  password: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null') as User | null,
    users: JSON.parse(localStorage.getItem('users') || '[]') as RegisteredUser[]
  }),

  actions: {
    register(email: string, password: string): boolean {
      const exists = this.users.find(u => u.email === email)

      if (exists) {
        return false
      }

      this.users.push({ email, password })
      localStorage.setItem('users', JSON.stringify(this.users))

      return true
    },

    login(email: string, password: string): boolean {
      const found = this.users.find(
        u => u.email === email && u.password === password
      )

      if (!found) {
        return false
      }

      this.user = { email }
      localStorage.setItem('user', JSON.stringify(this.user))

      return true
    },

    logout() {
      this.user = null
      localStorage.removeItem('user')
    }
  }
})