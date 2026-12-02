var crypto = require("crypto");
var usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
    var email = req.body && req.body.emailServer;
    var senha = req.body && req.body.senhaServer;

    if (email.trim() === "") {
        res.status(400).send("Informe seu e-mail!");
    } else if (senha === "") {
        res.status(400).send("Informe sua senha!");
    } else {
        email = email.trim();

        usuarioModel.autenticar(email, senha)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);
                    console.log(`Resultados: ${JSON.stringify(resultadoAutenticar)}`); // transforma JSON em String

                    if (resultadoAutenticar.length == 1) {
                        if (resultadoAutenticar[0].tipo_usuario !== "adm") {
                            res.status(403).send("Acesso permitido somente para administrador");
                            return;
                        }

                        var usuario = {
                            id: resultadoAutenticar[0].id,
                            email: resultadoAutenticar[0].email,
                            nome: resultadoAutenticar[0].nome,
                            tipo_usuario: resultadoAutenticar[0].tipo_usuario,
                            empresaId: resultadoAutenticar[0].empresaId
                        };

                        var token = crypto.randomUUID();
                        res.app.locals.sessoes.set(token, usuario);
                        res.setHeader("Set-Cookie", "fluxlog_sessao=" + encodeURIComponent(token) + "; Path=/; HttpOnly; SameSite=Lax");

                        res.json({
                            id: usuario.id,
                            email: usuario.email,
                            nome: usuario.nome,
                            tipo_usuario: usuario.tipo_usuario,
                            empresaId: usuario.empresaId
                        });

                        // empresaModel.buscarMercadosPorEmpresa(resultadoAutenticar[0].empresaId)
                        //     .then((resultadoAquarios) => {
                        //         if (resultadoAquarios.length > 0) {
                        //             res.json({
                        //                 id: resultadoAutenticar[0].id,
                        //                 email: resultadoAutenticar[0].email,
                        //                 nome: resultadoAutenticar[0].nome,
                        //                 senha: resultadoAutenticar[0].senha,

                        //             });
                        //         } else {
                        //             res.status(204).json({ aquarios: [] });
                        //         }
                        //     })
                    } else if (resultadoAutenticar.length == 0) {
                        res.status(403).send("Email e/ou senha inválido(s)");
                    } else {
                        res.status(403).send("Mais de um usuário com o mesmo login e senha!");
                    }
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }

}

function me(req, res) {
    if (!req.usuarioLogado) {
        res.status(401).send("Sessão inválida");
        return;
    }

    res.status(200).json(req.usuarioLogado);
}

function logout(req, res) {
    var cookieHeader = req.headers && req.headers.cookie;
    var token = null;

    if (cookieHeader) {
        var cookies = cookieHeader.split(";");

        for (var i = 0; i < cookies.length; i++) {
            var parte = cookies[i].trim();

            if (parte.indexOf("fluxlog_sessao=") === 0) {
                token = decodeURIComponent(parte.substring("fluxlog_sessao=".length));
                break;
            }
        }
    }

    if (token) {
        res.app.locals.sessoes.delete(token);
    }

    res.setHeader("Set-Cookie", "fluxlog_sessao=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax");
    res.status(204).end();
}

function cadastrar(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;
    var fkEmpresa = req.body.idEmpresaVincularServer;
    var tipoUsuario = req.body.tipoUsuarioServer || "comum";

    // Faça as validações dos valores
    if (nome == undefined) {
        res.status(400).send("Seu nome está undefined!");
    } else if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está undefined!");
    } else if (fkEmpresa == undefined) {
        res.status(400).send("Sua empresa a vincular está undefined!");
    } else {

        // Passe os valores como parâmetro e vá para o arquivo usuarioModel.js
        usuarioModel.cadastrar(nome, email, senha, fkEmpresa, tipoUsuario)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao realizar o cadastro! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

module.exports = {
    autenticar,
    cadastrar,
    me,
    logout
}
