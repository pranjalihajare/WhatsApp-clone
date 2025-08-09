// src/api/messages.js
import axios from "axios";
const BASE = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000/api";

export const fetchConversations = async () => {
  const res = await axios.get(`${BASE}/messages/conversations`);
  return res.data;
};

export const fetchMessages = async (wa_id) => {
  const res = await axios.get(`${BASE}/messages/${wa_id}`);
  return res.data;
};

export const sendMessageApi = async (payload) => {
  const res = await axios.post(`${BASE}/messages/send`, payload);
  return res.data;
};
