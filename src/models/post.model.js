import pool from "../config/db.js";

// Query para recuperar TODOS los posts con los datos completos de su autor.
const getAll = async () => {
  const [rows] = await pool.query(`
        SELECT 
            p.id, 
            p.titulo, 
            p.descripcion, 
            p.fecha_creacion, 
            p.categoria,
            a.id AS autor_id,
            a.nombre AS autor_nombre,
            a.email AS autor_email,
            a.imagen AS autor_imagen
        FROM posts p
        INNER JOIN autores a ON p.autor_id = a.id
        ORDER BY p.fecha_creacion DESC
    `);
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM posts WHERE id = ?", [id]);
  return rows[0];
};

// Query para crear un nuevo post.
const create = async ({ titulo, descripcion, categoria, autor_id }) => {
  const [result] = await pool.query(
    "INSERT INTO posts (titulo, descripcion, categoria, autor_id) VALUES (?, ?, ?, ?)",
    [titulo, descripcion, categoria, autor_id]
  );
  return result.insertId;
};

//  Posts por Autor específico
const getByAuthorId = async (autorId) => {
  const [rows] = await pool.query(
    `
        SELECT 
            p.id, 
            p.titulo, 
            p.descripcion, 
            p.fecha_creacion, 
            p.categoria,
            a.id AS autor_id,
            a.nombre AS autor_nombre,
            a.email AS autor_email,
            a.imagen AS autor_imagen
        FROM posts p
        INNER JOIN autores a ON p.autor_id = a.id
        WHERE p.autor_id = ?
        ORDER BY p.fecha_creacion DESC
    `,
    [autorId]
  );
  return rows;
};

export default {
  getAll,
  create,
  getByAuthorId,
  getById,
};
