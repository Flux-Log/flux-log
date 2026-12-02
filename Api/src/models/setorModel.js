var database = require("../database/config");

function listarPorEmpresa(empresaId) {
  var instrucaoSql = `
    SELECT id, nome, descricao, tempo_atencao_segundos, tempo_prolongado_segundos, ativo, fk_empresa
    FROM setor
    WHERE fk_empresa = ${empresaId}
    ORDER BY id ASC
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function cadastrar(nome, descricao, tempoAtencaoSegundos, tempoProlongadoSegundos, fkEmpresa) {
  var instrucaoSql = `
    INSERT INTO setor (nome, descricao, tempo_atencao_segundos, tempo_prolongado_segundos, fk_empresa)
    VALUES ('${nome}', '${descricao}', ${tempoAtencaoSegundos}, ${tempoProlongadoSegundos}, ${fkEmpresa})
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  listarPorEmpresa,
  cadastrar
};
