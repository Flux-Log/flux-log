CREATE DATABASE fluxlog;
USE fluxlog;

CREATE TABLE empresa (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome_fantasia VARCHAR(70) NOT NULL,
    cnpj CHAR(14) NOT NULL,
    razao_social VARCHAR(45) NOT NULL,
    fk_filial INT,
    FOREIGN KEY (fk_filial) REFERENCES empresa(id)
);

CREATE TABLE endereco (
    id INT PRIMARY KEY AUTO_INCREMENT,
    logradouro VARCHAR(100),
    cep CHAR(8) NOT NULL,
    fk_empresa INT NOT NULL,
    FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

CREATE TABLE usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(70) NOT NULL,
    email VARCHAR(70) NOT NULL UNIQUE,
    senha VARCHAR(45) NOT NULL,
    tipo_usuario VARCHAR(45),
    CONSTRAINT chTipo_usuario CHECK(tipo_usuario IN('adm', 'comum')),
    fk_empresa INT NOT NULL,
    FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

CREATE TABLE setor (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(70) NOT NULL,
    descricao VARCHAR(255),
    tempo_atencao_segundos INT,
    tempo_prolongado_segundos INT,
    ativo TINYINT DEFAULT 1,
    fk_empresa INT NOT NULL,
    FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

CREATE TABLE sensor (
    id INT PRIMARY KEY AUTO_INCREMENT,
    status_sensor VARCHAR(20),
    data_instalacao DATE,
    data_manutencao DATETIME,
    fk_setor INT NOT NULL,
    FOREIGN KEY (fk_setor) REFERENCES setor(id)
);

CREATE TABLE ocorrencia (
    id INT PRIMARY KEY AUTO_INCREMENT,
    data_hora_inicio DATETIME,
    data_hora_fim DATETIME,
    duracao_segundos INT,
    fk_sensor INT NOT NULL,
    FOREIGN KEY (fk_sensor) REFERENCES sensor(id)
);

INSERT INTO empresa (id, nome_fantasia, cnpj, razao_social, fk_filial) VALUES
    (1, 'Mercado Central - Matriz', '12345678000100', 'Mercado Central - Matriz S/A', NULL),
    (2, 'Mercado Primavera', '45678901000100', 'Mercado Primavera S/A', 1),
    (3, 'Mercado Boa Vista', '23456789000100', 'Mercado Boa Vista S/A', 1),
    (4, 'Mercado São João', '34567890000100', 'Mercado São João S/A', 1);

INSERT INTO empresa (id, nome_fantasia, cnpj, razao_social, fk_filial) VALUES
    (5, 'Mercado São João', '34567890000100', 'Mercadinho Atacadão', 1);

INSERT INTO endereco (id, logradouro, cep, fk_empresa) VALUES
    (1, 'Rua Central, 100', '01001000', 1),
    (2, 'Av. Primavera, 200', '02002000', 2),
    (3, 'Rua Boa Vista, 300', '03003000', 3),
    (4, 'Av. São João, 400', '04004000', 4);

INSERT INTO usuario (id, nome, email, senha, tipo_usuario, fk_empresa) VALUES
    (1, 'João Admin', 'joao@central.com', '12345678', 'adm', 1),
    (2, 'Maria Func', 'maria@primavera.com', '12345678', 'comum', 2),
    (3, 'Pedro Func', 'pedro@boavista.com', '12345678', 'comum', 3),
    (4, 'Ana Func', 'ana@saojoao.com', '12345678', 'comum', 4);

INSERT INTO setor (id, nome, descricao, tempo_atencao_segundos, tempo_prolongado_segundos, ativo, fk_empresa) VALUES
    (1, 'Bebidas', 'Setor de bebidas gerais', 120, 300, 1, 1),
    (2, 'Alimentos', 'Setor de alimentos não perecíveis', 120, 300, 1, 1),
    (3, 'Limpeza', 'Setor de produtos de limpeza', 120, 300, 1, 1),
    (4, 'Bebidas', 'Setor de bebidas gerais', 120, 300, 1, 2),
    (5, 'Alimentos', 'Setor de alimentos não perecíveis', 120, 300, 1, 2),
    (6, 'Limpeza', 'Setor de produtos de limpeza', 120, 300, 1, 2),
    (7, 'Bebidas', 'Setor de bebidas gerais', 120, 300, 1, 3),
    (8, 'Alimentos', 'Setor de alimentos não perecíveis', 120, 300, 1, 3),
    (9, 'Limpeza', 'Setor de produtos de limpeza', 120, 300, 1, 3),
    (10, 'Bebidas', 'Setor de bebidas gerais', 120, 300, 1, 4),
    (11, 'Alimentos', 'Setor de alimentos não perecíveis', 120, 300, 1, 4),
    (12, 'Limpeza', 'Setor de produtos de limpeza', 120, 300, 1, 4);

INSERT INTO sensor (id, status_sensor, data_instalacao, data_manutencao, fk_setor) VALUES
    (1, 'ATIVO', CURDATE(), NULL, 1),
    (2, 'ATIVO', CURDATE(), NULL, 2),
    (3, 'ATIVO', CURDATE(), NULL, 3),
    (4, 'ATIVO', CURDATE(), NULL, 4),
    (5, 'ATIVO', CURDATE(), NULL, 5),
    (6, 'ATIVO', CURDATE(), NULL, 6),
    (7, 'ATIVO', CURDATE(), NULL, 7),
    (8, 'ATIVO', CURDATE(), NULL, 8),
    (9, 'ATIVO', CURDATE(), NULL, 9),
    (10, 'ATIVO', CURDATE(), NULL, 10),
    (11, 'ATIVO', CURDATE(), NULL, 11),
    (12, 'ATIVO', CURDATE(), NULL, 12);

-- Empresa 1: 0 prolongados -> Normal
INSERT INTO ocorrencia (id, data_hora_inicio, data_hora_fim, duracao_segundos, fk_sensor) VALUES
    (1, DATE_SUB(NOW(), INTERVAL 15 MINUTE), DATE_SUB(NOW(), INTERVAL 12 MINUTE), 180, 1),
    (2, DATE_SUB(NOW(), INTERVAL 14 MINUTE), DATE_SUB(NOW(), INTERVAL 10 MINUTE), 240, 2),
    (3, DATE_SUB(NOW(), INTERVAL 13 MINUTE), DATE_SUB(NOW(), INTERVAL 11 MINUTE), 120, 3);

-- Empresa 2: 1 prolongado -> Atenção
INSERT INTO ocorrencia (id, data_hora_inicio, data_hora_fim, duracao_segundos, fk_sensor) VALUES
    (4, DATE_SUB(NOW(), INTERVAL 20 MINUTE), DATE_SUB(NOW(), INTERVAL 14 MINUTE), 360, 4),
    (5, DATE_SUB(NOW(), INTERVAL 18 MINUTE), DATE_SUB(NOW(), INTERVAL 15 MINUTE), 180, 5),
    (6, DATE_SUB(NOW(), INTERVAL 17 MINUTE), DATE_SUB(NOW(), INTERVAL 13 MINUTE), 240, 6);

-- Empresa 3: 2 prolongados -> Atenção
INSERT INTO ocorrencia (id, data_hora_inicio, data_hora_fim, duracao_segundos, fk_sensor) VALUES
    (7, DATE_SUB(NOW(), INTERVAL 25 MINUTE), DATE_SUB(NOW(), INTERVAL 19 MINUTE), 360, 7),
    (8, DATE_SUB(NOW(), INTERVAL 24 MINUTE), DATE_SUB(NOW(), INTERVAL 17 MINUTE), 420, 8),
    (9, DATE_SUB(NOW(), INTERVAL 22 MINUTE), DATE_SUB(NOW(), INTERVAL 20 MINUTE), 180, 9);

-- Empresa 4: 3 prolongados -> Congestionado
INSERT INTO ocorrencia (id, data_hora_inicio, data_hora_fim, duracao_segundos, fk_sensor) VALUES
    (10, DATE_SUB(NOW(), INTERVAL 30 MINUTE), DATE_SUB(NOW(), INTERVAL 24 MINUTE), 360, 10),
    (11, DATE_SUB(NOW(), INTERVAL 28 MINUTE), DATE_SUB(NOW(), INTERVAL 21 MINUTE), 420, 11),
    (12, DATE_SUB(NOW(), INTERVAL 27 MINUTE), DATE_SUB(NOW(), INTERVAL 18 MINUTE), 500, 12);
