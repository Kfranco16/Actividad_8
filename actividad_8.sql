
CREATE DATABASE IF NOT EXISTS blog_actividad;

USE blog_actividad;

CREATE TABLE IF NOT EXISTS autores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    imagen VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT NOT NULL,
    fecha_creacion DATE DEFAULT (CURRENT_DATE),
    categoria VARCHAR(50),
    autor_id INT, 
    
    
    CONSTRAINT fk_autor
    FOREIGN KEY (autor_id) 
    REFERENCES autores(id)
    ON DELETE CASCADE 
    ON UPDATE CASCADE
);

INSERT INTO autores (nombre, email, imagen) VALUES 
('Juan Perez', 'juan@example.com', 'juan.jpg'),
('Maria Lopez', 'maria@example.com', 'maria.jpg');

INSERT INTO posts (titulo, descripcion, categoria, autor_id) VALUES 
('Introducción a MySQL', 'Este es un post sobre bases de datos...', 'Tecnología', 1),
('Aprende Express', 'Express es un framework de Node...', 'Programación', 1),
('Diseño UX', 'La importancia del diseño...', 'Diseño', 2);