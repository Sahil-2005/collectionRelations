const express = require("express");
const router = express.Router();
const { getRelations } = require("../controller/relationsController");

// GET /api/relations
router.get("/relations", getRelations);

module.exports = router;