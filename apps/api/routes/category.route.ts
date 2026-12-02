import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getCategoryById,
  listCategories,
  updateCategory,
} from "../controllers/category.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import {
  validateCategoryId,
  validateCreateCategory,
  validateUpdateCategory,
} from "../validators/category.validator";

const categoryRouter = Router();

categoryRouter.get("/", listCategories);
categoryRouter.get("/:id", validateCategoryId, getCategoryById);

categoryRouter.post(
  "/",
  requireAuth,
  requireRole("SUPER_ADMIN", "ADMIN"),
  validateCreateCategory,
  createCategory,
);
categoryRouter.patch(
  "/:id",
  requireAuth,
  requireRole("SUPER_ADMIN", "ADMIN"),
  validateCategoryId,
  validateUpdateCategory,
  updateCategory,
);
categoryRouter.put(
  "/:id",
  requireAuth,
  requireRole("SUPER_ADMIN", "ADMIN"),
  validateCategoryId,
  validateUpdateCategory,
  updateCategory,
);
categoryRouter.delete(
  "/:id",
  requireAuth,
  requireRole("SUPER_ADMIN", "ADMIN"),
  validateCategoryId,
  deleteCategory,
);

export default categoryRouter;
