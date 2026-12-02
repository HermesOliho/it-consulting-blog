import type Category from "../models/category.model";
import type { CategoryDto } from "../types/category";

export const toCategoryDto = (category: Category): CategoryDto => ({
  id: category.id,
  name: category.name,
  description: category.description ?? null,
  status: category.status,
  created_at: category.created_at.toISOString(),
  updated_at: category.updated_at.toISOString(),
});
