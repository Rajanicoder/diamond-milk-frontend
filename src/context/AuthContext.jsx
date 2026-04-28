import { createContext, useContext, useEffect, useState } from 'react'
import axiosInstance from '../api/axiosInstance'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('dma_logged_in_user')
    const token = localStorage.getItem('token')

    if (savedUser && token) {
      setUser(JSON.parse(savedUser))
    }

    setLoading(false)
  }, [])

  const signup = async (formData) => {
    try {
      const response = await axiosInstance.post('/auth/signup', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })

      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
      }

      if (response.data.user) {
        localStorage.setItem(
          'dma_logged_in_user',
          JSON.stringify(response.data.user)
        )
        setUser(response.data.user)
      }

      return response.data
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Signup failed',
      }
    }
  }

  const login = async ({ email, password }) => {
    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password,
      })

      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
      }

      if (response.data.user) {
        localStorage.setItem(
          'dma_logged_in_user',
          JSON.stringify(response.data.user)
        )
        setUser(response.data.user)
      }

      return response.data
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      }
    }
  }

  const getMe = async () => {
    try {
      const response = await axiosInstance.get('/auth/me')

      if (response.data.user) {
        localStorage.setItem(
          'dma_logged_in_user',
          JSON.stringify(response.data.user)
        )
        setUser(response.data.user)
      }

      return response.data
    } catch (error) {
      logout()

      return {
        success: false,
        message: error.response?.data?.message || 'Session expired',
      }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('dma_logged_in_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signup,
        login,
        getMe,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}