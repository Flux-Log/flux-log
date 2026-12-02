var setorModel = require("../models/setorModel");

function listarPorEmpresa(req, res) {
  var empresaId = req.params.empresaId;

  setorModel.listarPorEmpresa(empresaId)
    .then((resultado) => {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).json([]);
      }
    })
    .catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar os setores: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function cadastrar(req, res) {
  var nome = req.body.nomeServer;
  var descricao = req.body.descricaoServer;
  var tempoAtencaoSegundos = req.body.tempoAtencaoSegundosServer;
  var tempoProlongadoSegundos = req.body.tempoProlongadoSegundosServer;
  var fkEmpresa = req.body.fkEmpresaServer;

  if (nome == undefined) {
    res.status(400).send("nome está undefined!");
  } else if (descricao == undefined) {
    res.status(400).send("descricao está undefined!");
  } else if (tempoAtencaoSegundos == undefined) {
    res.status(400).send("tempoAtencaoSegundos está undefined!");
  } else if (tempoProlongadoSegundos == undefined) {
    res.status(400).send("tempoProlongadoSegundos está undefined!");
  } else if (fkEmpresa == undefined) {
    res.status(400).send("fkEmpresa está undefined!");
  } else {
    setorModel.cadastrar(nome, descricao, tempoAtencaoSegundos, tempoProlongadoSegundos, fkEmpresa)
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
