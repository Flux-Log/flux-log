// sessão
function validarSessao() {
    var b_usuario = document.getElementById("b_usuario");

    return fetch("/usuarios/me", { cache: "no-store" }).then(function (resposta) {
        if (!resposta.ok) {
            window.location = "../login.html";
            return null;
        }

        return resposta.json().then(function (usuario) {
            window.usuarioLogado = usuario;

            if (b_usuario) {
                b_usuario.innerHTML = usuario.nome;
            }

            return usuario;
        });
    }).catch(function () {
        window.location = "../login.html";
        return null;
    });
}

function limparSessao(destino) {
    fetch("/usuarios/logout", { method: "POST" }).finally(function () {
        window.location = destino || "../login.html";
    });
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
