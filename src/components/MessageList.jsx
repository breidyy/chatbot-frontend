import React from "react";

export default function MessageList({ messages }) {
  return (
    <div
      style={{
        maxHeight: "350px",
        overflowY: "auto",
        marginBottom: "10px",
        padding: "10px",
        background: "#f7f7f7",
        borderRadius: "10px"
      }}
    >
      {messages.map((msg, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
            marginBottom: "8px"
          }}
        >
          <div
            style={{
              maxWidth: "70%",
              padding: "10px",
              borderRadius: "15px",
              lineHeight: "1.4",
              background:
                msg.sender === "user" ? "#4CAF50" : "#e5e5ea",
              color: msg.sender === "user" ? "#fff" : "#000",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              whiteSpace: "pre-line" // Para mostrar saltos de línea
            }}
          >
            {msg.text}
          </div>
        </div>
      ))}
    </div>
  );
}
