CREATE DATABASE IF NOT EXISTS fluxlog;
USE fluxlog;

CREATE TABLE empresa (
id INT PRIMARY KEY AUTO_INCREMENT,
nome_fantasia VARCHAR(70),
cnpj CHAR(14),
razao_social VARCHAR(45),
data_inicio_monitoramento DATE,
fk_filial INT,
FOREIGN KEY (fk_filial) REFERENCES empresa(id)
);

CREATE TABLE endereco (
id INT AUTO_INCREMENT,
logradouro VARCHAR(100),
cep CHAR(8),
fk_empresa INT NOT NULL,
PRIMARY KEY (fk_empresa, id),
KEY (id),
FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

CREATE TABLE usuario (
id INT AUTO_INCREMENT,
nome VARCHAR(70),
email VARCHAR(70) UNIQUE,
senha VARCHAR(45),
tipo_usuario VARCHAR(45),
CONSTRAINT chTipo_usuario CHECK(tipo_usuario IN ('adm', 'comum')),
fk_empresa INT NOT NULL,
PRIMARY KEY (fk_empresa, id),
KEY (id),
FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

CREATE TABLE setor (
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(70),
descricao VARCHAR(255),
ativo TINYINT DEFAULT 1,
fk_empresa INT NOT NULL,
FOREIGN KEY (fk_empresa) REFERENCES empresa(id)
);

CREATE TABLE sensor (
id INT PRIMARY KEY AUTO_INCREMENT,
status_sensor VARCHAR(20),
CONSTRAINT chkStatusSensor
CHECK (status_sensor IN('ativo', 'inativo', 'manutenção')),
data_instalacao DATETIME,
data_manutencao DATETIME,
rua VARCHAR(60) NOT NULL,
fk_setor INT NOT NULL,
FOREIGN KEY (fk_setor) REFERENCES setor(id)
);

CREATE TABLE historico_parametro (
    id INT PRIMARY KEY AUTO_INCREMENT,
    fk_setor INT NOT NULL,
    tempo_prolongado_segundos INT NOT NULL,
    tipo_parametro VARCHAR(20) NOT NULL,
    data_hora_alteracao DATETIME NOT NULL,
    data_inicio_vigencia DATE NOT NULL,
    data_fim_vigencia DATE,
    data_inicio_referencia DATE,
    data_fim_referencia DATE,
    FOREIGN KEY (fk_setor) REFERENCES setor(id)
);

CREATE TABLE ocorrencia (
id INT AUTO_INCREMENT,
data_hora_inicio DATETIME,
data_hora_fim DATETIME,
duracao_segundos INT NOT NULL,
CONSTRAINT chkDuracao CHECK (duracao_segundos > 120),
classificacao VARCHAR(20),
tempo_excedido_segundos INT,
status_ocorrencia VARCHAR(20),
fk_sensor INT NOT NULL,
fk_historico_parametro INT NOT NULL,
FOREIGN KEY (fk_historico_parametro) REFERENCES historico_parametro(id),
PRIMARY KEY (fk_sensor, id),
KEY (id),
FOREIGN KEY (fk_sensor) REFERENCES sensor(id)
);