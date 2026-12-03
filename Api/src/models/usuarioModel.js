var database = require("../database/config")

function autenticar(email, senha) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function entrar(): ", email)
   var instrucaoSql = `
        SELECT 
            u.id,
            u.nome,
            u.email,
            u.tipo_usuario,
            u.fk_empresa AS empresaId,
            e.fk_filial AS filialId
        FROM usuario u
        INNER JOIN empresa e
            ON u.fk_empresa = e.id
        WHERE u.email = ? 
          AND u.senha = ?;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, [email, senha]);
}

function cadastrar(nome, email, senha, fkEmpresa, tipoUsuario) {
    tipoUsuario = tipoUsuario || "adm";
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar():", nome, email, fkEmpresa, tipoUsuario);

    var instrucaoSql = `
        INSERT INTO usuario (nome, email, senha, tipo_usuario, fk_empresa) VALUES (?, ?, ?, ?, ?);
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, [nome, email, senha, tipoUsuario, fkEmpresa]);
}

module.exports = {
    autenticar,
    cadastrar
};