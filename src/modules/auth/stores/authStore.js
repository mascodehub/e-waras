import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/common/services/api'

function getSafeStorageItem(key) {
  const value = localStorage.getItem(key)
  if (!value || value === 'undefined') return null
  try {
    return JSON.parse(value)
  } catch (e) {
    console.error(`Failed to parse localStorage key "${key}":`, e)
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(getSafeStorageItem('waras_user'))
  const token = ref(localStorage.getItem('waras_token') || null)
  const isAuthenticated = ref(!!token.value)
  const isLoading = ref(false)
  const authError = ref(null)

  // Real backend Login function
  async function login(username, password) {
    isLoading.value = true
    authError.value = null
    try {
      const response = await api.post('/auth/login', { username, password })
      const payload = response.data
      
      // Store state
      token.value = payload.accessToken
      user.value = payload.user
      isAuthenticated.value = true
      
      // Persist to local storage
      localStorage.setItem('waras_token', payload.accessToken)
      localStorage.setItem('waras_user', JSON.stringify(payload.user))
      
      return response
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Gagal login. Periksa koneksi atau kredensial Anda.'
      authError.value = errMsg
      throw new Error(errMsg)
    } finally {
      isLoading.value = false
    }
  }

  // Real backend Logout function
  async function logout() {
    isLoading.value = true
    try {
      // call backend logout, but we clear client-side state anyway
      await api.post('/auth/logout')
    } catch (e) {
      console.warn('Backend logout failed or token already invalid', e)
    } finally {
      token.value = null
      user.value = null
      isAuthenticated.value = false
      isLoading.value = false
      
      localStorage.removeItem('waras_token')
      localStorage.removeItem('waras_user')
    }
  }

  // Fetch the current user profile from the server
  async function fetchProfile() {
    isLoading.value = true
    try {
      const response = await api.get('/auth/me')
      const profile = response.data
      
      user.value = {
        id: profile.id,
        fullName: profile.fullName,
        email: profile.email,
        roleName: profile.role?.name,
        unitId: profile.unit?.id,
        specialization: profile.specialization,
        avatarUrl: profile.avatarUrl
      }
      localStorage.setItem('waras_user', JSON.stringify(user.value))
    } catch (error) {
      console.error('Failed to fetch user profile:', error)
      // If unauthorized, interceptor clears state and redirects
    } finally {
      isLoading.value = false
    }
  }

  return { 
    user, 
    token, 
    isAuthenticated, 
    isLoading, 
    authError, 
    login, 
    logout, 
    fetchProfile 
  }
})
