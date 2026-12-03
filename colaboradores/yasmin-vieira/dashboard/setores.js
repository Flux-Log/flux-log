var express = require("express");
var router = express.Router();

var setorController = require("../controllers/setorController");

router.get("/listar/:idEmpresa", function (req, res) {
    setorController.listarPorEmpresa(req, res);
});

module.exports = router;