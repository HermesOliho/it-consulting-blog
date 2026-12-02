import type User from "../models/user.model";
import type { UserDto } from "../types/user";

export const toUserDto = (user: User): UserDto => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  status: user.status,
  created_at: user.created_at.toISOString(),
  updated_at: user.updated_at.toISOString(),
});
