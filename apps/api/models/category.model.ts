import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import db from "../config/db";

export type CategoryStatus = "ACTIVE" | "INACTIVE";

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "categorie";

class Category extends Model<
  InferAttributes<Category, { omit: "created_at" | "updated_at" }>,
  InferCreationAttributes<Category, { omit: "created_at" | "updated_at" }>
> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare slug: CreationOptional<string>;
  declare description: string | null;
  declare status: CreationOptional<CategoryStatus>;
  declare created_at: CreationOptional<Date>;
  declare updated_at: CreationOptional<Date>;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    slug: {
      type: DataTypes.VIRTUAL,
      get(this: Category) {
        return slugify(this.name);
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
      allowNull: false,
    },
  },
  {
    sequelize: db,
    tableName: "categories",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Category;
