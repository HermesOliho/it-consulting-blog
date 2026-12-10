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

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "article";

class Post extends Model<
  InferAttributes<Post, { omit: "createdAt" | "updatedAt" }>,
  InferCreationAttributes<Post, { omit: "createdAt" | "updatedAt" }>
> {
  declare id: CreationOptional<number>;
  declare title: string;
  declare slug: string;
  declare excerpt: string | null;
  declare content: string;
  declare coverImage: string | null;
  declare status: CreationOptional<PostStatus>;
  declare publishedAt: Date | null;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare categoryId: number | null;
  declare authorId: number;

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
    slug: {
      type: DataTypes.VIRTUAL,
      get(this: Post) {
        return slugify(this.title);
      },
    },
    excerpt: {
      type: DataTypes.VIRTUAL,
      get(this: Post) {
        return this.content.slice(0, 200);
      },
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
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "published_at",
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "category_id",
    },
    authorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "user_id",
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
