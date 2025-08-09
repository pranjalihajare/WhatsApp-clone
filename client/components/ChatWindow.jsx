// src/components/ChatWindow.jsx
"use client";
import React, { useEffect, useRef, useState } from "react";

const StatusIcon = ({ status }) => {
  if (!status) return null;
  if (status === "sent") return <span>✓</span>;
  if (status === "delivered") return <span>✓✓</span>;
  if (status === "read") return <span className="text-blue-500">✓✓</span>;
  return <span>{status}</span>;
};

export default function ChatWindow({
  messages = [],
  onSend,
  activeUser,
  isMobile,
  setShowChat,
}) {
  const [text, setText] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeUser]);

  const submit = (e) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText("");
  };

  if (!activeUser) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500">
        Select a conversation
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
     <div className="flex items-center gap-3 p-3 border-b bg-black-700 text-white">
  {isMobile && (
    <button
      className="md:hidden px-2 py-1 rounded hover:bg-gray-700"
      onClick={() => setShowChat(false)}
    >
      ←
    </button>
  )}
  <div>
    <div className="font-semibold">{activeUser.name || activeUser.wa_id}</div>
    <div className="text-sm text-gray-300">{activeUser.wa_id}</div>
  </div>
</div>


      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-900">
        {messages.map((m) => {
          const outbound = m.direction === "outbound";
          const bubbleClass = outbound ? "bg-[#DCF8C6] text-gray-900 self-end" : "bg-white text-gray-900 self-start";
          const time = m.time || new Date(m.timestamp || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          return (
            <div key={m.id ?? Math.random()} className={`flex ${outbound ? "justify-end" : "justify-start"} mb-3`}>
              <div className={`max-w-[80%] p-3 rounded-lg shadow ${bubbleClass} ${outbound ? "rounded-br-none" : "rounded-bl-none"}`}>
                <div className="whitespace-pre-wrap">{m.message ?? m.text}</div>
                <div className="text-[11px] text-gray-500 mt-1 flex items-center justify-end gap-2">
                  <span>{time}</span>
                  {outbound && <StatusIcon status={m.status} />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form onSubmit={submit} className="p-3 border-t bg-black-800 flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full">
          Send
        </button>
      </form>
    </div>
  );
}
