import db from "../config/db";
import User from "./user.model";
import Post from "./post.model";
import Comment from "./comment.model";
import Category from "./category.model";

// Définition des associations
User.hasMany(Post, { foreignKey: "user_id", as: "posts" });
Post.belongsTo(User, { foreignKey: "user_id", as: "author" });

Category.hasMany(Post, { foreignKey: "category_id", as: "posts" });
Post.belongsTo(Category, {
  foreignKey: "category_id",
  as: "category",
  onDelete: "SET NULL",
});

Post.hasMany(Comment, {
  foreignKey: "post_id",
  as: "comments",
  onDelete: "CASCADE",
});
Comment.belongsTo(Post, { foreignKey: "post_id", as: "post" });

User.hasMany(Comment, {
  foreignKey: "user_id",
  as: "comments",
  onDelete: "SET NULL",
});
Comment.belongsTo(User, { foreignKey: "user_id", as: "author" });

const syncModels = async () => {
  try {
    await db.sync({ alter: false });
    console.log("Modèles synchronisés avec succès");
  } catch (error) {
    console.error("Erreur lors de la synchronisation des modèles:", error);
    throw error;
  }
};

export { User, Post, Comment, Category, syncModels };
