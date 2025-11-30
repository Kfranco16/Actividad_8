// src/models/autor.model.js
import pool from "../config/db.js";

const getAll = async () => {
  const [rows] = await pool.query("SELECT * FROM autores");
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM autores WHERE id = ?", [id]);
  return rows[0];
};

const create = async ({ nombre, email, imagen }) => {
  const [result] = await pool.query(
    "INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)",
    [nombre, email, imagen]
  );
  return result.insertId; // Devolvemos el ID del nuevo autor
};

export default {
  getAll,
  getById,
  create,
};
