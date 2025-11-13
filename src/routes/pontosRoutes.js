
const express = require("express");
const router = express.Router();
const pontosController = require("../controllers/pontosController");

router.get("/", pontosController.buscarPontos);

module.exports = router;
