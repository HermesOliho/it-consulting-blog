import type { UserRole, UserStatus } from "../models/user.model";

export interface UserDto {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}
