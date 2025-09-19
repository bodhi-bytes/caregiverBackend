const express = require("express");
const router = express.Router();
const {
    getConversations,
    startConversation,
    getMessages,
} = require("../controllers/chatController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getConversations);
router.post("/start", protect, startConversation);
router.get("/:id/messages", protect, getMessages);

module.exports = router;
