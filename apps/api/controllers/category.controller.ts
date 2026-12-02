import { Request, Response } from "express";
import { Category } from "../models/index.model";
import { toCategoryDto } from "../mappers";
import { isValidId } from "../utils";
import type { ApiError, ApiResponse } from "../types/api";
import type { CategoryDto } from "../types/category";
import type {
  CategoryIdParams,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../validators/category.validator";

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "categorie";

const getAvailableSlug = async (name: string, ignoreId?: number) => {
  const baseSlug = slugify(name);
  let slug = baseSlug;
  let suffix = 2;

  while (true) {
    const existing = await Category.findOne({ where: {} });
    if (!existing || (ignoreId && existing.id === ignoreId)) {
      return slug;
    }
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
};

const getId = (id: string | string[]) => (isValidId(id) ? Number(id) : null);

export const listCategories = async (
  _req: Request,
  res: Response<ApiResponse<CategoryDto[]>>,
) => {
  try {
    const categories = await Category.findAll({
      order: [["name", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      data: categories.map(toCategoryDto),
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des catégories :", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur !",
    });
  }
};

export const getCategoryById = async (
  req: Request<CategoryIdParams, ApiResponse<CategoryDto>>,
  res: Response<ApiResponse<CategoryDto>>,
) => {
  try {
    const id = getId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide !",
      });
    }

    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Catégorie non trouvée !",
      });
    }

    return res.status(200).json({
      success: true,
      data: toCategoryDto(category),
    });
  } catch (error) {
    console.error("Erreur lors de la récupération de la catégorie :", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur !",
    });
  }
};

export const createCategory = async (
  req: Request<{}, ApiResponse<CategoryDto>, CreateCategoryInput>,
  res: Response<ApiResponse<CategoryDto>>,
) => {
  try {
    const name = req.body.name;

    const category = await Category.create({
      name,
      description: req.body.description ?? null,
      status: req.body.status ?? "ACTIVE",
    });

    return res.status(201).json({
      success: true,
      data: toCategoryDto(category),
    });
  } catch (error) {
    console.error("Erreur lors de la création de la catégorie :", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur !",
    });
  }
};

export const updateCategory = async (
  req: Request<CategoryIdParams, ApiResponse<CategoryDto>, UpdateCategoryInput>,
  res: Response<ApiResponse<CategoryDto>>,
) => {
  try {
    const id = getId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide !",
      });
    }

    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Catégorie non trouvée !",
      });
    }

    const nextName = req.body.name ?? category.name;

    await category.update({
      name: nextName,
      description:
        req.body.description !== undefined
          ? req.body.description
          : category.description,
      status: req.body.status !== undefined ? req.body.status : category.status,
    });

    return res.status(200).json({
      success: true,
      data: toCategoryDto(category),
    });
  } catch (error) {
    console.error("Erreur lors de la modification de la catégorie :", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur !",
    });
  }
};

export const deleteCategory = async (
  req: Request<CategoryIdParams, ApiError>,
  res: Response<ApiError>,
) => {
  try {
    const id = getId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Identifiant invalide !",
      });
    }

    const deleted = await Category.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Catégorie non trouvée !",
      });
    }

    return res.status(204).send();
  } catch (error) {
    console.error("Erreur lors de la suppression de la catégorie :", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur !",
    });
  }
};
