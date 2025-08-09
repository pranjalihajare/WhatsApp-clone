const Message = require("../models/Message");

// Group messages by wa_id to get conversation list
const getConversations = async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      {
        $group: {
          _id: "$wa_id",
          name: { $first: "$name" },
          lastMessageAt: { $max: "$timestamp" },
        },
      },
      { $sort: { lastMessageAt: -1 } }
    ]);
    res.json(conversations.map(c => ({
      wa_id: c._id,
      name: c.name,
      lastMessageAt: c.lastMessageAt,
    })));
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch conversations" });
  }
};

const getMessagesByWaId = async (req, res) => {
  try {
    const messages = await Message.find({ wa_id: req.params.wa_id }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { wa_id, name, message } = req.body;

    const newMsg = await Message.create({
      id: `msg-${Date.now()}`,
      wa_id,
      name,
      message,
      timestamp: new Date(),
      status: "sent",
      direction: "outbound",
    });

    res.status(201).json(newMsg);
  } catch (error) {
    res.status(500).json({ error: "Failed to send message" });
  }
};

module.exports = {
  getConversations,
  getMessagesByWaId,
  sendMessage,
};
