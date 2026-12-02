import { CategoryStatus } from "../models/category.model";

export interface CategoryDto {
  id: number;
  name: string;
  description: string | null;
  status: CategoryStatus;
  created_at: string;
  updated_at: string;
}
