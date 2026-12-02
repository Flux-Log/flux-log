CREATE DATABASE fluxlog;
USE fluxlog;

-- TABELA EMPRESA
CREATE TABLE empresa (
id INT PRIMARY KEY AUTO_INCREMENT,
nome_fantasia VARCHAR(70) NOT NULL,
cnpj CHAR(14) NOT NULL,
razao_social VARCHAR(45) NOT NULL,
data_inicio_monitoramento DATE,
fk_filial INT,
FOREIGN KEY (fk_filial) REFERENCES empresa(id)
);

-- TABELA ENDERECO
CREATE TABLE endereco (
id INT PRIMARY KEY AUTO_INCREMENT,
logradouro VARCHAR(100) NOT NULL,
cep CHAR(8) NOT NULL,
fk_empresa INT NOT NULL,
FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

-- TABELA USUARIO
CREATE TABLE usuario (
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(70) NOT NULL,
email VARCHAR(70) NOT NULL UNIQUE,
senha VARCHAR(45) NOT NULL,
tipo_usuario VARCHAR(45) NOT NULL,
CONSTRAINT chTipo_usuario CHECK (tipo_usuario IN ('adm', 'comum')),
fk_empresa INT NOT NULL,
FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

-- TABELA SETOR
CREATE TABLE setor (
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(70) NOT NULL,
descricao VARCHAR(255),
ativo TINYINT DEFAULT 1,
fk_empresa INT NOT NULL,
FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

-- TABELA SENSOR
CREATE TABLE sensor (
id INT PRIMARY KEY AUTO_INCREMENT,
status_sensor VARCHAR(20),
CONSTRAINT chkStatusSensor CHECK (status_sensor IN ('ativo', 'inativo', 'manutenção')),
data_instalacao DATETIME NOT NULL,
data_manutencao DATETIME,
rua VARCHAR(60) NOT NULL,
fk_setor INT NOT NULL,
FOREIGN KEY (fk_setor) REFERENCES setor(id)
);

-- TABELA HISTORICO_PARAMETRO
CREATE TABLE historico_parametro (
id INT PRIMARY KEY AUTO_INCREMENT,
tempo_prolongado_segundos INT NOT NULL,
tipo_parametro VARCHAR(20) NOT NULL,
data_hora_alteracao DATETIME NOT NULL,
data_inicio_vigencia DATE NOT NULL,
data_fim_vigencia DATE,
data_inicio_referencia DATE,
data_fim_referencia DATE,
fk_setor INT NOT NULL,
FOREIGN KEY (fk_setor) REFERENCES setor(id)
);

-- TABELA OCORRENCIA
CREATE TABLE ocorrencia (
id INT PRIMARY KEY AUTO_INCREMENT,
data_hora_inicio DATETIME,
data_hora_fim DATETIME,
duracao_segundos INT NOT NULL,
CONSTRAINT chkDuracao CHECK (duracao_segundos > 120),
classificacao VARCHAR(20),
tempo_excedido_segundos INT,
status_ocorrencia VARCHAR(20) NOT NULL DEFAULT 'encerrado',
CONSTRAINT chkStatusOcorrencia CHECK (status_ocorrencia = 'encerrado'),
fk_sensor INT NOT NULL,
fk_historico_parametro INT NULL,
FOREIGN KEY (fk_sensor) REFERENCES sensor(id),
FOREIGN KEY (fk_historico_parametro) REFERENCES historico_parametro(id)
);