// Adresse de base de l'API (définie dans .env.local, sinon "/api")
const API_URL: string = import.meta.env.VITE_API_URL ?? '/api'
const AUTH_TOKEN_KEY = 'it-consulting-auth-token'

// Événement envoyé à toute l'application quand le serveur répond "401 : non connecté"
export const UNAUTHORIZED_EVENT = 'auth:unauthorized'

export function setAuthToken(token: string | null): void {
  if (token) sessionStorage.setItem(AUTH_TOKEN_KEY, token)
  else sessionStorage.removeItem(AUTH_TOKEN_KEY)
}

// Erreur personnalisée : porte le code HTTP (404, 401, 500...)
export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// Extrait un message lisible d'une erreur quelconque (pour l'afficher à l'écran)
export function getErrorMessage(error: unknown): string {
  return error instanceof ApiError ? error.message : 'Une erreur est survenue.'
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown // sera converti en JSON automatiquement
}

export async function http<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let response: Response

  try {
    const token = sessionStorage.getItem(AUTH_TOKEN_KEY)
    response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    })
  } catch {
    // Serveur éteint, pas d'internet...
    throw new ApiError('Impossible de joindre le serveur. Vérifiez votre connexion.', 0)
  }

  // 204 = succès sans contenu (ex : suppression)
  if (response.status === 204) return undefined as T

  let body: unknown = null
  try {
    body = await response.json()
  } catch {
    // réponse vide ou qui n'est pas du JSON : on continue
  }

  if (!response.ok) {
    if (response.status === 401 && path !== '/auth/login') {
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    }
    const message = (body as { message?: string } | null)?.message
    throw new ApiError(message ?? 'Une erreur est survenue.', response.status)
  }

  return body as T
}