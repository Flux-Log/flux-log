var ocorrenciaModel = require("../models/ocorrenciaModel");

function buscarSemanal(req, res){
    var idEmpresa = req.params.idEmpresa; // -> Decidir parâmetro utilizado
    //req.params -> o que veio depois da barra na URL

    ocorrenciaModel.buscarSemanal(idEmpresa)
        .then((resultado) => {
            if(resultado.length > 0) {
                res.status(200).json(resultado);
                //achou o resultado
            }else {
                res.status(204).json([]);
                //rota certa, não achou os dados
            }
        })
        .catch((erro) => {
            console.log(erro);

            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = {buscarSemanal};