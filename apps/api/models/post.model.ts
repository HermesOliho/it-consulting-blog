import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  NonAttribute,
} from "sequelize";
import db from "../config/db";
import type User from "./user.model";
import type Category from "./category.model";

export type PostStatus = "DRAFT" | "PUBLISHED";

class Post extends Model<
  InferAttributes<Post, { omit: "created_at" | "updated_at" }>,
  InferCreationAttributes<Post, { omit: "created_at" | "updated_at" }>
> {
  declare id: CreationOptional<number>;
  declare title: string;
  declare content: string;
  declare coverImage: string | null;
  declare status: CreationOptional<PostStatus>;
  declare published_at: Date | null;
  declare created_at: CreationOptional<Date>;
  declare updated_at: CreationOptional<Date>;
  declare category_id: number | null;
  declare user_id: number;

  declare author?: NonAttribute<User | null>;
  declare category?: NonAttribute<Category | null>;
}

Post.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    coverImage: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("DRAFT", "PUBLISHED"),
      allowNull: false,
      defaultValue: "DRAFT",
    },
    published_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize: db,
    tableName: "posts",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Post;
