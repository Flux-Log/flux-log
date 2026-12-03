var setorModel = require("../models/setorModel");

function listarPorEmpresa(req, res) {
    var idEmpresa = req.params.empresaId;

    setorModel.listarPorEmpresa(idEmpresa)
        .then(function (resultado) {
            if (resultado.length > 0) {
                res.status(200).json(resultado);
            } else {
                res.status(204).send("Nenhum resultado encontrado!");
            }
        }).catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao buscar os setores: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function listarPorEmpresaDashboard(req, res) {
    var idEmpresa = req.params.idEmpresa;

    setorModel.listarPorEmpresaDashboard(idEmpresa)
        .then(function (resultado) {
            if (resultado.length > 0) {
                res.status(200).json(resultado);
            } else {
                res.status(204).send("Nenhum resultado encontrado!");
            }
        }).catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao buscar os setores: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function cadastrar(req, res) {
  var nome = req.body.nomeServer;
  var tempoAtencaoMinutos = req.body.tempoAtencaoMinutosServer;
  var tempoProlongadoMinutos = req.body.tempoProlongadoMinutosServer;
  var fkEmpresa = req.body.fkEmpresaServer;

  var tempoAtencaoSegundos = 120;
  var tempoProlongadoSegundos = 300;

  if (tempoAtencaoMinutos != undefined && tempoAtencaoMinutos !== "") {
    tempoAtencaoSegundos = Number(tempoAtencaoMinutos) * 60;
  }

  if (tempoProlongadoMinutos != undefined && tempoProlongadoMinutos !== "") {
    tempoProlongadoSegundos = Number(tempoProlongadoMinutos) * 60;
  }

  if (nome == undefined) {
    res.status(400).send("nome está undefined!");
  } else if (fkEmpresa == undefined) {
    res.status(400).send("fkEmpresa está undefined!");
  } else {
    setorModel.cadastrar(nome, tempoAtencaoSegundos, tempoProlongadoSegundos, fkEmpresa)
      .then((resultado) => {
        res.status(201).json(resultado);
      })
      .catch((erro) => {
        console.log(erro);
        console.log("Houve um erro ao realizar o cadastro do setor: ", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
      });
  }
}

function editar(req, res) {
  var idSetor = req.params.idSetor;
  var tempoAtencaoMinutos = req.body.tempoAtencaoMinutosServer;
  var tempoProlongadoMinutos = req.body.tempoProlongadoMinutosServer;

  var tempoAtencaoSegundos = 120;
  var tempoProlongadoSegundos = 300;

  if (tempoAtencaoMinutos != undefined && tempoAtencaoMinutos !== "") {
    tempoAtencaoSegundos = Number(tempoAtencaoMinutos) * 60;
  }

  if (tempoProlongadoMinutos != undefined && tempoProlongadoMinutos !== "") {
    tempoProlongadoSegundos = Number(tempoProlongadoMinutos) * 60;
  }

  if (idSetor == undefined) {
    res.status(400).send("idSetor está undefined!");
  } else if (Number.isNaN(tempoAtencaoSegundos) || Number.isNaN(tempoProlongadoSegundos)) {
    res.status(400).send("Os limites informados são inválidos!");
  } else if (tempoAtencaoSegundos <= 0 || tempoProlongadoSegundos <= 0) {
    res.status(400).send("Os limites precisam ser maiores que zero!");
  } else if (tempoProlongadoSegundos <= tempoAtencaoSegundos) {
    res.status(400).send("O limite de prolongado precisa ser maior que o limite de atenção!");
  } else {
    setorModel.editar(idSetor, tempoAtencaoSegundos, tempoProlongadoSegundos)
      .then((resultado) => {
        res.status(200).json(resultado);
      })
      .catch((erro) => {
        console.log(erro);
        console.log("Houve um erro ao atualizar o setor: ", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
      });
  }
}

module.exports = {
  listarPorEmpresa,
  cadastrar,
  editar,
  listarPorEmpresaDashboard
};
