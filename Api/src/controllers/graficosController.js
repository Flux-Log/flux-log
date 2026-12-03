var graficosModel = require("../models/graficoModel");

function obterIdSetor(req) {
  var idSetor = req.query.idSetor;

  if (idSetor == undefined || idSetor === "") {
    return null;
  }

  var idSetorNumero = Number(idSetor);
  if (Number.isNaN(idSetorNumero)) {
    return null;
  }

  return idSetorNumero;
}

function buscarSemanal(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);
  var idSetor = obterIdSetor(req);

  graficosModel.buscarSemanal(idEmpresa, idSetor)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar as ocorrencias: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarMaiorAumento(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);
  var idSetor = obterIdSetor(req);

  graficosModel.buscarMaiorAumento(idEmpresa, idSetor)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado[0]);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar o maior aumento: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarMenosOcorrencias(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);
  var idSetor = obterIdSetor(req);

  graficosModel.buscarMenosOcorrencias(idEmpresa, idSetor)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado[0]);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar a menor alta: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function listarSetores(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);

  graficosModel.listarSetores(idEmpresa)
    .then(function (resultado) {
      res.status(200).json(resultado);
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao listar os setores: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarVariacaoGeral(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);
  var idSetor = obterIdSetor(req);

  graficosModel.buscarVariacaoGeral(idEmpresa, idSetor)
    .then(function (resultado) {
      if (resultado.length === 0) {
        res.status(204).send("Nenhum resultado encontrado!");
        return;
      }

      var semanaAtual = Number(resultado[0].semanaAtual) || 0;
      var semanaAnterior = Number(resultado[0].semanaAnterior) || 0;

      var variacaoPercentual = 0;
      if (semanaAnterior > 0) {
        variacaoPercentual = ((semanaAtual - semanaAnterior) / semanaAnterior) * 100;
      }

      var descricao = "";
      if (semanaAnterior === 0 && semanaAtual === 0) {
        descricao = "Sem ocorrencias na semana atual e na semana anterior.";
      } else if (semanaAnterior === 0) {
        descricao = `Sem base comparativa na semana anterior; houve ${semanaAtual} ocorrencias nesta semana.`;
      } else if (variacaoPercentual > 0) {
        descricao = `Esta semana ficou ${variacaoPercentual.toFixed(1)}% acima da semana anterior (${semanaAtual} vs ${semanaAnterior} ocorrencias).`;
      } else if (variacaoPercentual < 0) {
        descricao = `Esta semana ficou ${Math.abs(variacaoPercentual).toFixed(1)}% abaixo da semana anterior (${semanaAtual} vs ${semanaAnterior} ocorrencias).`;
      } else {
        descricao = `Esta semana ficou igual a semana anterior (${semanaAtual} vs ${semanaAnterior} ocorrencias).`;
      }

      res.status(200).json({
        semanaAtual: semanaAtual,
        semanaAnterior: semanaAnterior,
        variacaoPercentual: Number(variacaoPercentual.toFixed(1)),
        descricao: descricao
      });
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar a variacao geral: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarTempoComprometido(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);

  graficosModel.buscarTempoComprometido(idEmpresa)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado[0]);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar o tempo comprometido: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarSetorCritico(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);

  graficosModel.buscarSetorCritico(idEmpresa)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado[0]);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar o setor critico: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarHorarioPico(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);

  graficosModel.buscarHorarioPico(idEmpresa)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado[0]);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar o horario pico: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarPorHora(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);

  graficosModel.buscarPorHora(idEmpresa)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar ocorrencias por hora: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarComparativoSemanas(req, res) {
  var idEmpresa = Number(req.params.idEmpresa);

  graficosModel.buscarComparativoSemanas(idEmpresa)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    }).catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar o comparativo de semanas: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
  buscarSemanal,
  buscarMaiorAumento,
  buscarMenosOcorrencias,
  listarSetores,
  buscarVariacaoGeral,
  buscarTempoComprometido,
  buscarSetorCritico,
  buscarHorarioPico,
  buscarPorHora,
  buscarComparativoSemanas
};