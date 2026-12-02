var express = require("express");
var router = express.Router();

var setorController = require("../controllers/setorController");

router.get("/:empresaId", function (req, res) {
  setorController.listarPorEmpresa(req, res);
});

router.post("/cadastrar", function (req, res) {
  setorController.cadastrar(req, res);
});

router.put("/editar/:idSetor", function (req, res) {
  setorController.editar(req, res);
});

module.exports = router;
