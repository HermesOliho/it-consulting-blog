import type { UserRole, UserStatus } from "../models/user.model";

export interface UserDto {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  created_at: string;
  updated_at: string;
}
