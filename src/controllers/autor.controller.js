// src/controllers/autor.controller.js
import AutorModel from "../models/autor.model.js";

const getAllAutores = async (req, res, next) => {
  try {
    const autores = await AutorModel.getAll();
    res.json(autores);
  } catch (error) {
    next(error); // Pasa el error al middleware de errores en app.js
  }
};

const getAutorById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const autor = await AutorModel.getById(id);
    if (!autor) {
      return res.status(404).json({ message: "Autor no encontrado" });
    }
    res.json(autor);
  } catch (error) {
    next(error);
  }
};

const createAutor = async (req, res, next) => {
  try {
    // Validamos que vengan los datos mínimos
    const { nombre, email, imagen } = req.body;
    if (!nombre || !email) {
      return res
        .status(400)
        .json({ message: "Nombre y Email son obligatorios" });
    }

    const newAutorId = await AutorModel.create({ nombre, email, imagen });

    // Devolvemos el autor creado (opcionalmente podrías buscarlo por ID para devolverlo completo)
    res.status(201).json({
      id: newAutorId,
      nombre,
      email,
      imagen,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getAllAutores,
  createAutor,
  getAutorById,
};
