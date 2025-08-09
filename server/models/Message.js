// models/Message.js
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  id: String, // unique message id
  wa_id: String, // sender ID
  name: String,
  message: String,
  timestamp: Date,
  status: String, // sent, delivered, read
  direction: String, // inbound or outbound
});

module.exports = mongoose.model("Message", messageSchema);
