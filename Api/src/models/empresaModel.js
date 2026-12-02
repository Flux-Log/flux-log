var database = require("../database/config");

function buscarPorId(id) {
  var instrucaoSql = `SELECT * FROM empresa WHERE id = '${id}'`;

  return database.executar(instrucaoSql);
}

function listar() {
  var instrucaoSql = `SELECT id, nome_fantasia, cnpj, razao_social, fk_filial FROM empresa`;

  return database.executar(instrucaoSql);
}

function buscarPorCnpj(cnpj) {
  var instrucaoSql = `SELECT * FROM empresa WHERE cnpj = '${cnpj}'`;

  return database.executar(instrucaoSql);
}

function cadastrar(razaoSocial, cnpj, nomeFantasia) {
  var instrucaoSql = `INSERT INTO empresa (nome_fantasia, cnpj, razao_social) VALUES ('${nomeFantasia}', '${cnpj}', '${razaoSocial}')`;
 
  return database.executar(instrucaoSql);
}

function cadastrarMercado(nomeFantasia, razaoSocial, cnpj) {
  var instrucaoSql = `INSERT INTO empresa (nome_fantasia, cnpj, razao_social) VALUES ('${nomeFantasia}', '${cnpj}', '${razaoSocial}')`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function listarOperacoes() {
  var instrucaoSql = `
    SELECT
      e.id,
      e.nome_fantasia,
      e.cnpj,
      e.razao_social,
      COALESCE((
        SELECT CONCAT(en.logradouro, ', ', en.cep)
        FROM endereco en
        WHERE en.fk_empresa = e.id
        ORDER BY en.id DESC
        LIMIT 1
      ), '-') AS endereco,
      COALESCE((
        SELECT COUNT(*)
        FROM setor s
        WHERE s.fk_empresa = e.id
      ), 0) AS total_setores,
      CASE
        WHEN COALESCE((
          SELECT COUNT(*)
          FROM usuario u
          WHERE u.fk_empresa = e.id
            AND u.tipo_usuario = 'comum'
        ), 0) > 0 THEN 'Sim'
        ELSE 'Não'
      END AS possui_funcionario,
      CASE
        WHEN COALESCE((
          SELECT COUNT(*)
          FROM setor s
          WHERE s.fk_empresa = e.id
        ), 0) >= 4 THEN 'Congestionado'
        WHEN COALESCE((
          SELECT COUNT(*)
          FROM setor s
          WHERE s.fk_empresa = e.id
        ), 0) >= 2 THEN 'Atenção'
        ELSE 'Normal'
      END AS status_mercado
    FROM empresa e
    ORDER BY e.id ASC;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = { buscarPorCnpj, buscarPorId, cadastrar, listar, listarOperacoes };
