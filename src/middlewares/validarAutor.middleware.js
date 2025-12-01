// src/middlewares/validarAutor.middleware.js
import AutorModel from "../models/autor.model.js";

// Middleware para verificar que el autor existe antes de crear un post
const validarAutorExiste = async (req, res, next) => {
  try {
    const { autor_id } = req.body;

    // Validar que autor_id esté presente
    if (!autor_id) {
      return res.status(400).json({
        message: "El campo 'autor_id' es obligatorio",
      });
    }

    // Verificar si el autor existe en la base de datos
    const autor = await AutorModel.getById(autor_id);

    if (!autor) {
      return res.status(404).json({
        message: `El usuario con ID ${autor_id} no existe en la base de datos`,
      });
    }

    // Si el autor existe, lo guardamos en req para usarlo después si es necesario
    req.autor = autor;

    // Pasar al siguiente middleware o controlador
    next();
  } catch (error) {
    next(error);
  }
};

export default validarAutorExiste;
