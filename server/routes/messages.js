const express = require("express");
const router = express.Router();
const {
  getConversations,
  getMessagesByWaId,
  sendMessage,
} = require("../controllers/messageController");

// GET /api/messages/conversations
router.get("/conversations", getConversations);

// GET /api/messages/:wa_id
router.get("/:wa_id", getMessagesByWaId);

// POST /api/messages/send
router.post("/send", sendMessage);

module.exports = router;
