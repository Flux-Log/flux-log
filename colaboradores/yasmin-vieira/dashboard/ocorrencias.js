var express = require("express");
var router = express.Router();
var ocorrenciaController = require("../controllers/ocorrenciaController");

router.get("/semanal/:idEmpresa", function (req, res) {
    ocorrenciaController.buscarSemanal(req, res);
});

module.exports = router;