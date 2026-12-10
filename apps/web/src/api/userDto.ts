import type { User, UserRole, UserStatus } from '../types'

export interface ApiUserDto {
  id: number
  name: string
  email: string
  role: UserRole
  status: UserStatus
  createdAt: string
}

export function normalizeUser(dto: ApiUserDto): User {
  return {
    id: dto.id,
    name: dto.name,
    email: dto.email,
    role: dto.role,
    status: dto.status,
    created_at: dto.createdAt,
  }
}
