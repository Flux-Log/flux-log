var setorModel = require("../models/setorModel");

function listarPorEmpresa(req, res) {
  var empresaId = req.params.empresaId;

  setorModel.listarPorEmpresa(empresaId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch(function (erro) {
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

module.exports = {
  listarPorEmpresa,
  cadastrar
};
