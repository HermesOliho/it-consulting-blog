import express from "express";
import cors from "cors";
import { syncModels } from "./models/index.model";
import { PORT, URL_ORIGIN } from "./config/env";
import userRouter from "./routes/user.route";
import authRouter from "./routes/auth.route";
import articleRouter from "./routes/article.route";
import categoryRouter from "./routes/category.route";
import adminArticleRouter from "./routes/admin/article.route";
import adminCommentRouter from "./routes/admin/comment.route";

const app = express();

app.use(express.json());

// Autoriser les URL des frontends et les méthodes HTTP via CORS
app.use(
  cors({
    origin: URL_ORIGIN?.split(","),
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// Test du serveur (route racine)
app.get("/", (_req, res) => {
  return res
    .status(200)
    .send(
      "Bienvenue sur l'API de mon blog IT Consulting ! Tout marche très bien.",
    );
});

// Déclarer les routes
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/articles", articleRouter);
app.use("/api/admin/articles", adminArticleRouter);
app.use("/api/admin/comments", adminCommentRouter);

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route non trouvée`,
    path: req.originalUrl,
  });
});

app.listen(PORT, async (err) => {
  if (err) {
    console.log(`Une erreur s'est produite: ${err}`);
  } else {
    try {
      await syncModels();
      console.log(`Serveur lancé à http://localhost:${PORT}/`);
    } catch (error) {
      console.error("Erreur lors de la synchronisation des modèles:", error);
    }
  }
});
