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

export type CommentStatus = "PENDING" | "APPROUVED" | "REJECTED";
export type CommentAuthorType = "member" | "visitor";

class Comment extends Model<
  InferAttributes<Comment, { omit: "createdAt" | "updatedAt" }>,
  InferCreationAttributes<Comment, { omit: "createdAt" | "updatedAt" }>
> {
  declare id: CreationOptional<number>;
  declare postId: number;
  declare authorId: number | null;
  declare authorType: CreationOptional<CommentAuthorType>;
  declare name: string;
  declare email: string | null;
  declare content: string;
  declare status: CreationOptional<CommentStatus>;
  declare approved: CreationOptional<boolean>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  declare author?: NonAttribute<User | null>;
}

Comment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "post_id",
    },
    authorId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "user_id",
    },
    authorType: {
      type: DataTypes.VIRTUAL,
      get(this: Comment) {
        return this.authorId === null ? "visitor" : "member";
      },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: "visitor_name",
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: true,
      field: "visitor_email",
      validate: {
        isEmail: true,
      },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "APPROUVED", "REJECTED"),
      allowNull: false,
      defaultValue: "PENDING",
    },
    approved: {
      type: DataTypes.VIRTUAL,
      get(this: Comment) {
        return this.status === "APPROUVED";
      },
    },
  },
  {
    sequelize: db,
    tableName: "comments",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Comment;
