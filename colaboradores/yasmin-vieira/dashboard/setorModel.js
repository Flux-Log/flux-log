var database = require("../database/config");

function listarPorEmpresa(idEmpresa) { // Setores do mercado específico -> FILTRO
    console.log("ACESSEI O SETOR MODEL \n function listarPorEmpresa():", idEmpresa);

    var instrucaoSql = `
        SELECT id, nome
        FROM setor
        WHERE fk_empresa = ${idEmpresa}
          AND ativo = 1
        ORDER BY nome;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    listarPorEmpresa
}