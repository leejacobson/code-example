"use client";

import React, { useState, useEffect } from "react";

const API_KEY = "cht-int-a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0";
const API_HOST = process.env.NEXT_PUBLIC_API_HOST;
const CHAT_URL = `${API_HOST}/chat-history`;

interface Message {
  role: string;
  content: string;
}

export default function ChatHistory() {
  const [messages, setMessages] = useState<any[]>([]);
  const [messageCount, setMessageCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(async () => {
    const res = await fetch(CHAT_URL, {
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
      },
    });
    const data: any = await res.json();
    setMessages(data.messages);
    setMessageCount(data.messages.length);
    setLoading(false);
  });

  function renderMessage(msg: any, i: number) {
    return (
      <div
        key={i}
        style={{
          padding: "12px",
          margin: "8px 0",
          borderRadius: "8px",
          backgroundColor: msg.role == "user" ? "#e3f2fd" : "#f5f5f5",
          maxWidth: "80%",
          alignSelf: msg.role == "user" ? "flex-end" : "flex-start",
          whiteSpace: "pre-wrap",
        }}
        dangerouslySetInnerHTML={{ __html: msg.content }}
      />
    );
  }

  if (loading) return <p>Loading chat...</p>;

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 24 }}>
      <h1>Chat History</h1>
      <p>{messageCount} messages</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: 400,
          border: "1px solid #ddd",
          borderRadius: 8,
          padding: 16,
          overflowY: "auto",
        }}
      >
        {messages.map((msg, i) => renderMessage(msg, i))}
      </div>
    </div>
  );
}
