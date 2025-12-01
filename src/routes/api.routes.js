import { Router } from "express";
import apiAutores from "./api/autores.routes.js";
import apiPosts from "./api/post.routes.js";

const router = Router();

// Definimos las rutas finales
router.use("/autores", apiAutores);
router.use("/posts", apiPosts);

export default router;
