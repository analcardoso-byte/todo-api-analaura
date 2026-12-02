DROP DATABASE IF EXISTS todo;
CREATE DATABASE todo;
USE todo;

CREATE TABLE tarefas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  prioridade VARCHAR(10) NOT NULL,
  status VARCHAR(10) NOT NULL
);

INSERT INTO tarefas (titulo, prioridade, status) VALUES
  ('Estudar para a prova de PBE', 'alta', 'fazendo'),
  ('Lavar a louça', 'media', 'feita'),
  ('Arrumar o quarto', 'baixa', 'a_fazer');

  CREATE TABLE categorias (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(50) NOT NULL
);

CREATE TABLE tarefas (
id INT AUTO_INCREMENT PRIMARY KEY,
titulo VARCHAR(100) NOT NULL,
prioridade VARCHAR(10) NOT NULL,
status VARCHAR(10) NOT NULL,
categoria_id INT,
FOREIGN KEY (categoria_id) REFERENCES (categoria_id)
);

INSERT INTO categorias (nome) VALUES
('Escola'),
('Casa'),
('Pessoal');

INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES
('Estudar para a prova de PBE', 'alta', 'fazendo', 1),
('Lavar a louça', 'media', 'feita', 1),
('Arrumar o quarto', 'baixa', 'a_fazer', 2);

SELECT * FROM categorias;

CREATE TABLE categorias (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(50) NOT NULL
);
CREATE TABLE tarefas (
  

id INT AUTO_INCREMENT PRIMARY KEY,
titulo VARCHAR(100) NOT NULL,
prioridade VARCHAR(10) NOT NULL,
status VARCHAR(10) NOT NULL,
categoria_id INT,
FOREIGN KEY (categoria_id) REFERENCES categorias(id)
INSERT INTO categorias (nome) VALUES
);


CREATE TABLE categorias (
 id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(50) NOT NULL 
);

INSERT INTO categorias (nome) VALUES
('Escola'),
('Casa'),
('Pessoal');
INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES
('Estudar para a prova de PBE', 'alta', 'fazendo', 1),
('Lavar a louça', 'media', 'feita', 2),
('Arrumar o quarto', 'baixa', 'a_fazer', 2);


 
 
 
 
 