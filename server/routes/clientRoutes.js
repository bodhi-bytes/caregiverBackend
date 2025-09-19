const express = require("express");
const router = express.Router();
const { getClients } = require("../controllers/clientController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getClients);

module.exports = router;
