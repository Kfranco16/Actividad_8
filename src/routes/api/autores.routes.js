// src/routes/autores.routes.js
import { Router } from "express";
import AutorController from "../../controllers/autor.controller.js";

const router = Router();

// Definimos las rutas finales
// GET /api/autores
router.get("/", AutorController.getAllAutores);
router.get("/:id", AutorController.getAutorById);

// POST /api/autores
router.post("/", AutorController.createAutor);

export default router;
