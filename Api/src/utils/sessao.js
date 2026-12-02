var crypto = require("crypto");

var COOKIE_NOME = "fluxlog_sessao";
var sessoes = new Map();

function criarSessao(usuario) {
    var token = crypto.randomUUID();

    sessoes.set(token, {
        usuario: usuario,
        criadoEm: Date.now()
    });

    return token;
}

function extrairToken(req) {
    var cookieHeader = req.headers && req.headers.cookie;

    if (!cookieHeader) {
        return null;
    }

    var cookies = cookieHeader.split(";");

    for (var i = 0; i < cookies.length; i++) {
        var parte = cookies[i].trim();

        if (parte.indexOf(COOKIE_NOME + "=") === 0) {
            return decodeURIComponent(parte.substring(COOKIE_NOME.length + 1));
        }
    }

    return null;
}

function obterUsuarioDaRequisicao(req) {
    var token = extrairToken(req);

    if (!token) {
        return null;
    }

    var sessao = sessoes.get(token);

    if (!sessao) {
        return null;
    }

    return sessao.usuario;
}

function anexarCookieResposta(res, token) {
    res.setHeader("Set-Cookie", COOKIE_NOME + "=" + encodeURIComponent(token) + "; Path=/; HttpOnly; SameSite=Lax");
}

function encerrarSessao(req, res) {
    var token = extrairToken(req);

    if (token) {
        sessoes.delete(token);
    }

    res.setHeader("Set-Cookie", COOKIE_NOME + "=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax");
}

function middleware(req, res, next) {
    req.usuarioLogado = obterUsuarioDaRequisicao(req);
    next();
}

module.exports = {
    criarSessao,
    anexarCookieResposta,
    encerrarSessao,
    middleware,
    obterUsuarioDaRequisicao
};
