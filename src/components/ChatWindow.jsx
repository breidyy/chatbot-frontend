import React, { useState } from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import MenuPreguntas from "./MenuPreguntas";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);

  const handleSend = (text) => {
    const userMessage = { sender: "user", text };
    const botMessage = {
      sender: "bot",
      text: "Lo siento, aún no estoy conectado al backend 😅"
    };
    setMessages((prev) => [...prev, userMessage, botMessage]);
  };

  return (
    <div
      style={{
        width: "420px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        background: "#fff"
      }}
    >
      <h2 style={{ textAlign: "center" }}>EduSex Chatbot</h2>
      
      {/* Menu de Preguntas (solo se muestra si no hay mensajes aún) */}
      {messages.length === 0 && <MenuPreguntas onSelect={handleSend} />}
      
      <MessageList messages={messages} />
      <MessageInput onSend={handleSend} />
    </div>
  );
}
