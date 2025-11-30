import { Router } from "express";
import apiAutores from "./api/autores.routes.js";

const router = Router();

// Definimos las rutas finales
router.use("/autores", apiAutores);

export default router;
