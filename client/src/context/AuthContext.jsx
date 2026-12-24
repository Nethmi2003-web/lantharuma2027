import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    const raw = localStorage.getItem('lantharuma_admin')
    return raw ? JSON.parse(raw) : null
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const verify = async () => {
      const token = localStorage.getItem('lantharuma_token')
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const res = await api.get('/auth/me')
        setAdmin(res.data.data)
        localStorage.setItem('lantharuma_admin', JSON.stringify(res.data.data))
      } catch {
        localStorage.removeItem('lantharuma_token')
        localStorage.removeItem('lantharuma_admin')
        setAdmin(null)
      } finally {
        setLoading(false)
      }
    }
    verify()
  }, [])

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    const { token, admin: user } = res.data.data
    localStorage.setItem('lantharuma_token', token)
    localStorage.setItem('lantharuma_admin', JSON.stringify(user))
    setAdmin(user)
    return user
  }

  const logout = () => {
    localStorage.removeItem('lantharuma_token')
    localStorage.removeItem('lantharuma_admin')
    setAdmin(null)
  }

  const canAccess = (...roles) => admin && roles.includes(admin.role)

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, canAccess }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
