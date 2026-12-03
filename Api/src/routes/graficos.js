var express = require("express");
var router = express.Router();

var graficosController = require("../controllers/graficosController");

router.get("/semanal/:idEmpresa", function (req, res) {
  graficosController.buscarSemanal(req, res);
});

router.get("/maior-aumento/:idEmpresa", function (req, res) {
  graficosController.buscarMaiorAumento(req, res);
});

router.get("/menor-aumento/:idEmpresa", function (req, res) {
  graficosController.buscarMenosOcorrencias(req, res);
});

router.get("/setores/:idEmpresa", function (req, res) {
  graficosController.listarSetores(req, res);
});

router.get("/variacao-geral/:idEmpresa", function (req, res) {
  graficosController.buscarVariacaoGeral(req, res);
});

router.get("/tempo-comprometido/:idEmpresa", function (req, res) {
  graficosController.buscarTempoComprometido(req, res);
});

router.get("/setor-critico/:idEmpresa", function (req, res) {
  graficosController.buscarSetorCritico(req, res);
});

router.get("/horario-pico/:idEmpresa", function (req, res) {
  graficosController.buscarHorarioPico(req, res);
});

router.get("/por-hora/:idEmpresa", function (req, res) {
  graficosController.buscarPorHora(req, res);
});

router.get("/comparativo-semanas/:idEmpresa", function (req, res) {
  graficosController.buscarComparativoSemanas(req, res);
});

module.exports = router;