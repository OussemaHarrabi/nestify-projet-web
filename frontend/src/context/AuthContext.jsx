import React, { createContext, useState, useContext, useEffect } from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const API_URL = import.meta.env.VITE_API_BASE_URL

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const token = Cookies.get('token')
    if (token) {
      try {
        const response = await axios.get(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setUser(response.data.user)
      } catch (error) {
        Cookies.remove('token')
        setUser(null)
      }
    }
    setLoading(false)
  }

  const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/api/auth/login`, {
      email,
      password
    })
    Cookies.set('token', response.data.token, { expires: 7 })
    setUser(response.data.user)
    return response.data
  }

  const signup = async (userData) => {
    const response = await axios.post(`${API_URL}/api/auth/signup`, userData)
    Cookies.set('token', response.data.token, { expires: 7 })
    setUser(response.data.user)
    return response.data
  }

  const logout = () => {
    Cookies.remove('token')
    setUser(null)
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
    isPromoter: user?.role === 'promoter'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
