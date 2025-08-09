// src/components/UserList.jsx
"use client";
import React from "react";

export default function UserList({
  users = [],
  onSelect,
  activeUserId,
  isMobile,
  setShowChat,
}) {
  const handleClick = (wa_id) => {
    onSelect(wa_id);
    if (isMobile) setShowChat(true);
  };

  return (
    <div className="w-full md:w-1/3 h-full overflow-y-auto bg-gray-900 border-r border-gray-700">
      {users.length === 0 ? (
        <div className="p-6 text-gray-400">No conversations</div>
      ) : (
        users.map((user) => (
          <div
            key={user.wa_id}
            onClick={() => handleClick(user.wa_id)}
            className={`p-4 cursor-pointer transition-colors duration-150 flex flex-col ${
              activeUserId === user.wa_id ? "bg-gray-700" : "hover:bg-gray-800"
            }`}
          >
            <div className={`font-semibold ${activeUserId === user.wa_id ? "text-white" : "text-white"}`}>
              {user.name || user.wa_id}
            </div>
            <div className="text-sm text-gray-300">{user.wa_id}</div>
          </div>
        ))
      )}
    </div>
  );
}
