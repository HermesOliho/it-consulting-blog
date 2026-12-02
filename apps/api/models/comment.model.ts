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

class Comment extends Model<
  InferAttributes<Comment, { omit: "created_at" | "updated_at" }>,
  InferCreationAttributes<Comment, { omit: "created_at" | "updated_at" }>
> {
  declare id: CreationOptional<number>;
  declare visitor_name: string;
  declare visitor_email: string | null;
  declare content: string;
  declare status: CreationOptional<CommentStatus>;
  declare created_at: CreationOptional<Date>;
  declare updated_at: CreationOptional<Date>;
  declare user_id: number | null;
  declare post_id: number;

  declare author?: NonAttribute<User | null>;
}

Comment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    visitor_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    visitor_email: {
      type: DataTypes.STRING(150),
      allowNull: true,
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
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    post_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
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
