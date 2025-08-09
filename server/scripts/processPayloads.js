// scripts/processPayloads.js
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Message = require("../models/Message");
require("dotenv").config();

async function main() {
  await mongoose.connect(process.env.MONGO_URI);

  const payloadDir = path.join(__dirname, "../payloads");
  const files = fs.readdirSync(payloadDir);

  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(payloadDir, file), "utf-8"));

    // Determine type (message or status)
    if (data.messages) {
      for (let msg of data.messages) {
        await Message.create({
          id: msg.id,
          wa_id: data.contacts[0].wa_id,
          name: data.contacts[0].profile.name,
          message: msg.text.body,
          timestamp: new Date(parseInt(msg.timestamp) * 1000),
          status: "sent",
          direction: msg.from_me ? "outbound" : "inbound",
        });
      }
    } else if (data.status) {
      // Update existing message status
      await Message.updateOne(
        { id: data.status.id },
        { $set: { status: data.status.status } }
      );
    }
  }

  console.log("Processing complete.");
  process.exit();
}

main();
