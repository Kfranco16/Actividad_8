// src/controllers/post.controller.js
import PostModel from "../models/post.model.js";

// Maneja GET /api/posts
const getAllPosts = async (req, res, next) => {
  try {
    const posts = await PostModel.getAll();
    // Nota: El modelo ya trae los datos del autor gracias al JOIN.
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await PostModel.getById(id);
    if (!post) {
      return res.status(404).json({ message: "Post no encontrado" });
    }
    res.json(post);
  } catch (error) {
    next(error);
  }
};

// Maneja POST /api/posts (Criterio 4)
const createPost = async (req, res, next) => {
  try {
    const { titulo, descripcion, categoria, autor_id } = req.body;

    if (!titulo || !descripcion || !autor_id) {
      return res
        .status(400)
        .json({ message: "Título, descripción y autor_id son obligatorios." });
    }

    const newPostId = await PostModel.create({
      titulo,
      descripcion,
      categoria,
      autor_id,
    });

    res.status(201).json({
      message: "Post creado con éxito",
      id: newPostId,
    });
  } catch (error) {
    next(error);
  }
};

// Maneja GET /api/posts/autor/:autorId (Criterio 6)
const getPostsByAuthor = async (req, res, next) => {
  try {
    const { autorId } = req.params; // Capturamos el ID de la URL

    const posts = await PostModel.getByAuthorId(autorId);

    if (posts.length === 0) {
      return res.status(404).json({
        message: `No se encontraron posts para el autor con ID ${autorId}`,
      });
    }

    res.json(posts);
  } catch (error) {
    next(error);
  }
};

export default {
  getAllPosts,
  createPost,
  getPostsByAuthor,
  getById,
};
