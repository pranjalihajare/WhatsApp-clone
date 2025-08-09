// src/app/page.jsx
"use client";
import React, { useEffect, useState } from "react";
import UserList from "@/components/UserList";
import ChatWindow from "@/components/ChatWindow";
import { fetchConversations, fetchMessages, sendMessageApi } from "@/api/messages";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [activeUserId, setActiveUserId] = useState(null);
  const [msgs, setMsgs] = useState([]); // messages for active user
  const [isMobile, setIsMobile] = useState(false);
  const [showChat, setShowChat] = useState(false);

  // detect mobile
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // load conversations
  useEffect(() => {
    fetchConversations().then(setUsers).catch(() => {
      // fallback sample users if backend not ready
      setUsers([{ wa_id: "12345", name: "John Doe" }]);
    });
  }, []);

  // load messages when active user changes
  useEffect(() => {
    if (!activeUserId) {
      setMsgs([]);
      return;
    }
    fetchMessages(activeUserId)
      .then((data) => setMsgs(data))
      .catch(() => setMsgs([]));
  }, [activeUserId]);

  const activeUser = users.find((u) => u.wa_id === activeUserId);

  const handleSend = async (text) => {
    // local optimistic update
    const newMsg = {
      id: `local-${Date.now()}`,
      wa_id: activeUserId,
      name: activeUser?.name || activeUserId,
      message: text,
      timestamp: new Date().toISOString(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
      direction: "outbound",
    };
    setMsgs((p) => [...p, newMsg]);

    // persist to DB
    try {
      const saved = await sendMessageApi({
        wa_id: activeUserId,
        name: activeUser?.name || activeUserId,
        message: text,
      });
      // update local message id/status if needed — here we replace local id
      setMsgs((p) => p.map((m) => (m.id === newMsg.id ? saved : m)));
    } catch (err) {
      // on error, mark failed (optional)
      setMsgs((p) => p.map((m) => (m.id === newMsg.id ? { ...m, status: "failed" } : m)));
      console.error("Failed to save message", err);
    }
  };

  return (
    <div className="h-screen flex flex-col md:flex-row">
      {isMobile ? (
        showChat ? (
          <ChatWindow
            messages={msgs}
            onSend={handleSend}
            activeUser={activeUser}
            isMobile={true}
            setShowChat={setShowChat}
          />
        ) : (
          <UserList
            users={users}
            onSelect={(id) => setActiveUserId(id)}
            activeUserId={activeUserId}
            isMobile={true}
            setShowChat={setShowChat}
          />
        )
      ) : (
        <>
          <UserList
            users={users}
            onSelect={(id) => setActiveUserId(id)}
            activeUserId={activeUserId}
            isMobile={false}
            setShowChat={setShowChat}
          />
          <ChatWindow
            messages={msgs}
            onSend={handleSend}
            activeUser={activeUser}
            isMobile={false}
            setShowChat={setShowChat}
          />
        </>
      )}
    </div>
  );
}
