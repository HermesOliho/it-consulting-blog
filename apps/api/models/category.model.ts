import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import db from "../config/db";

export type CategoryStatus = "ACTIVE" | "INACTIVE";

class Category extends Model<
  InferAttributes<Category, { omit: "created_at" | "updated_tt" }>,
  InferCreationAttributes<Category, { omit: "created_at" | "updated_tt" }>
> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare description: string | null;
  declare status: CreationOptional<CategoryStatus>;
  declare created_at: CreationOptional<Date>;
  declare updated_tt: CreationOptional<Date>;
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
  },
);

export default Category;
