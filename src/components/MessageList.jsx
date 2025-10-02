import React from "react";

export default function MessageList({ messages }) {
  return (
    <div style={{ 
      minHeight: "250px", 
      maxHeight: "300px", 
      overflowY: "auto", 
      padding: "8px", 
      background: "#f9f9f9", 
      borderRadius: "8px",
      marginBottom: "10px"
    }}>
      {messages.map((msg, i) => (
        <div 
          key={i} 
          style={{ 
            textAlign: msg.sender === "user" ? "right" : "left", 
            margin: "5px 0" 
          }}
        >
          <span 
            style={{ 
              display: "inline-block", 
              padding: "6px 12px", 
              borderRadius: "12px", 
              background: msg.sender === "user" ? "#cce5ff" : "#d4edda" 
            }}
          >
            {msg.text}
          </span>
        </div>
      ))}
    </div>
  );
}
