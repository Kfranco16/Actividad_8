// src/routes/posts.routes.js
import { Router } from "express";
import PostController from "../../controllers/post.controller.js";
import validarAutorExiste from "../../middlewares/validarAutor.middleware.js";

const router = Router();

//  GET para todos los posts
router.get("/", PostController.getAllPosts);
// GET para posts por autor específico
router.get("/autor/:autorId", PostController.getPostsByAuthor);
// GET para un post por ID
router.get("/:id", PostController.getById);

// POST para crear un post - aplicar middleware de validación de autor
router.post("/", validarAutorExiste, PostController.createPost);

export default router;
