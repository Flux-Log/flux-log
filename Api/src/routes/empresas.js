var express = require("express");
var router = express.Router();

var empresaController = require("../controllers/empresaController");

//Recebendo os dados do html e direcionando para a função cadastrar de usuarioController.js
router.post("/cadastrar", function (req, res) {
    empresaController.cadastrar(req, res);
})

router.post("/cadastrar-mercado", function (req, res) {
    empresaController.cadastrarMercado(req, res);
})

router.get("/buscar", function (req, res) {
    empresaController.buscarPorCnpj(req, res);
});

router.get("/buscar/:id", function (req, res) {
  empresaController.buscarPorId(req, res);
});

router.get("/:id/listar", function (req, res) {
  empresaController.listar(req, res);
});

router.get("/:id/operacoes", function (req, res) {
  empresaController.listarOperacoes(req, res);
});

module.exports = router;
