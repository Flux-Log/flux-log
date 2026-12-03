var empresaModel = require("../models/empresaModel");
var usuarioModel = require("../models/usuarioModel");
var enderecoModel = require("../models/enderecoModel");

function buscarPorCnpj(req, res) {
  var cnpj = req.query.cnpj;

  empresaModel.buscarPorCnpj(cnpj).then((resultado) => {
    res.status(200).json(resultado);
  });
}

function listar(req, res) {
  var empresaId = req.params.id

  empresaModel.listar(empresaId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar as empresas: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function listarOperacoes(req, res) {
  var empresaId = req.params.id

  empresaModel.listarOperacoes(empresaId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar as operações: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarPorId(req, res) {
  var id = req.params.id;

  empresaModel.buscarPorId(id).then((resultado) => {
    res.status(200).json(resultado);
  });
}

function cadastrar(req, res) {
  var cnpj = req.body.cnpjServer;
  var razaoSocial = req.body.razaoSocialServer;
  var nomeFantasia = req.body.nomeFantasiaServer;
  var nome = req.body.nomeServer;
  var email = req.body.emailServer;
  var senha = req.body.senhaServer;
  var logradouro = req.body.logradouroServer;
  var cep = req.body.cepServer;


  empresaModel.buscarPorCnpj(cnpj).then((resultado) => {
    if (resultado.length > 0) {
      res
        .status(401)
        .json({ mensagem: `a empresa com o cnpj ${cnpj} já existe` });
    } else {
      empresaModel.cadastrar(razaoSocial, cnpj, nomeFantasia).then((resultado) => {
        var fk_empresa = resultado.insertId 
        usuarioModel.cadastrar(nome, email, senha, fk_empresa, "adm")
        enderecoModel.cadastrar(logradouro, cep, fk_empresa)
        res.status(201).json(resultado);
      });
    }
  });
}

function cadastrarMercado(req, res) {
  var cnpj = req.body.cnpjServer;
  var razaoSocial = req.body.razaoSocialServer;
  var nomeFantasia = req.body.nomeFantasiaServer;
  var logradouro = req.body.logradouroServer;
  var cep = req.body.cepServer;
  var matriz = req.body.matrizServer

  if (cnpj == undefined) {
    res.status(400).send("cnpj está undefined!");
  } else if (razaoSocial == undefined) {
    res.status(400).send("razaoSocial está undefined!");
  } else if (nomeFantasia == undefined) {
    res.status(400).send("nomeFantasia está undefined!");
  } else if (logradouro == undefined) {
    res.status(400).send("logradouro está undefined!");
  } else if (cep == undefined) {
    res.status(400).send("cep está undefined!");
  } else {
    empresaModel.buscarPorCnpj(cnpj).then((resultado) => {
      if (resultado.length > 0) {
        res.status(401).json({ mensagem: `a empresa com o cnpj ${cnpj} já existe` });
      } else {
        empresaModel.cadastrarMercado(nomeFantasia, razaoSocial, cnpj, matriz).then((resultado) => {
          var fk_empresa = resultado.insertId;

          enderecoModel.cadastrar(logradouro, cep, fk_empresa)
            .then(() => {
              res.status(201).json(resultado);
            })
            .catch((erro) => {
              console.log(erro);
              console.log("Houve um erro ao cadastrar o endereço do mercado: ", erro.sqlMessage);
              res.status(500).json(erro.sqlMessage);
            });
        }).catch((erro) => {
          console.log(erro);
          console.log("Houve um erro ao cadastrar o mercado: ", erro.sqlMessage);
          res.status(500).json(erro.sqlMessage);
        });
      }
    }).catch((erro) => {
      console.log(erro);
      console.log("Houve um erro ao buscar a empresa pelo CNPJ: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
  }
}

module.exports = {
  buscarPorCnpj,
  buscarPorId,
  cadastrar,
  cadastrarMercado,
  listar,
  listarOperacoes,
};
