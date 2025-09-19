const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getCaregiver } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/caregiver", protect, getCaregiver);

module.exports = router;
