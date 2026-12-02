// sessão
async function obterUsuarioLogado() {
    var resposta = await fetch("/usuarios/me", { cache: "no-store" });

    if (!resposta.ok) {
        throw new Error("Sessão inválida");
    }

    return resposta.json();
}

async function validarSessao() {
    var b_usuario = document.getElementById("b_usuario");

    try {
        var usuario = await obterUsuarioLogado();
        window.usuarioLogado = usuario;

        if (b_usuario) {
            b_usuario.innerHTML = usuario.nome;
        }

        return usuario;
    } catch (erro) {
        window.location = "../login.html";
        return null;
    }
}

async function limparSessao(destino) {
    var redirecionarPara = destino || "../login.html";

    try {
        await fetch("/usuarios/logout", { method: "POST" });
    } catch (erro) {
        console.error(erro);
    }

    window.location = redirecionarPara;
}

// carregamento (loading)
function aguardar() {
    var divAguardar = document.getElementById("div_aguardar");
    divAguardar.style.display = "flex";
}

function finalizarAguardar(texto) {
    var divAguardar = document.getElementById("div_aguardar");
    divAguardar.style.display = "none";

    var divErrosLogin = document.getElementById("div_erros_login");
    if (texto) {
        divErrosLogin.style.display = "flex";
        divErrosLogin.innerHTML = texto;
    }
}
