const express = require("express");
const DepenseRepository = require("../repositories/DepenseRepository");
const DepenseService = require("../services/DepenseService");
const DepenseController = require("../controllers/DepenseController");

const router = express.Router();

const depenseRepository = new DepenseRepository();
const depenseService = new DepenseService(depenseRepository);
const depenseController = new DepenseController(depenseService);

router.post("/", depenseController.creerDepense);
router.get("/:id", depenseController.obtenirDepense);

module.exports = router;
