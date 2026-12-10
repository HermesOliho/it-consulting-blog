import { ApiError, http, setAuthToken } from '../lib/http'
import { USE_MOCK } from '../lib/config'
import type { User } from '../types'
import { normalizeUser, type ApiUserDto } from './userDto'

interface ApiEnvelope<T> {
  success: boolean
  data: T
}

// POST /api/auth/login : le serveur renvoie un JWT Bearer.
export async function login(email: string, password: string): Promise<User> {
  if (USE_MOCK) {
    const mock = await import('../mocks/users')
    return mock.login(email, password)
  }
  const response = await http<ApiEnvelope<{ user: ApiUserDto; token: string }>>('/auth/login', {
    method: 'POST',
    body: { email, password },
  })
  setAuthToken(response.data.token)
  return normalizeUser(response.data.user)
}

// POST /api/admin/auth/logout : endpoint protégé ; le client supprime ensuite le JWT.
export async function logout(): Promise<void> {
  if (USE_MOCK) {
    const mock = await import('../mocks/users')
    return mock.logout()
  }
  try {
    await http<void>('/admin/auth/logout', { method: 'POST' })
  } finally {
    setAuthToken(null)
  }
}

// GET /api/auth/me : "qui suis-je ?" (renvoie null si personne n'est connecté)
export async function getCurrentUser(): Promise<User | null> {
  if (USE_MOCK) {
    const mock = await import('../mocks/users')
    return mock.currentUser()
  }
  try {
    const response = await http<ApiEnvelope<ApiUserDto>>('/auth/me')
    return normalizeUser(response.data)
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      setAuthToken(null)
      return null
    }
    throw error
  }
}