const express = require("express");
const router = express.Router();
const { getConfigById, updateRemark } = require("../controllers/ConfigController");

router.get("/configurations/:id", getConfigById);
router.put("/configurations/:id", updateRemark);

module.exports = router;
