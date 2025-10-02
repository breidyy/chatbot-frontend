import React, { useState } from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import MenuPreguntas from "./MenuPreguntas";
import { sendMessage } from "../services/api";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [showMenu, setShowMenu] = useState(true); // Controla si mostramos el menú inicial

  const handleSend = async (text) => {
    // Ocultamos menú al enviar pregunta
    setShowMenu(false);

    // 1. Agregar mensaje del usuario
    const userMessage = { sender: "user", text };
    setMessages((prev) => [...prev, userMessage]);

    // 2. Llamar al backend
    const response = await sendMessage(text);

    // 3. Agregar respuesta del bot
    const botMessage = { sender: "bot", text: response.answer };
    setMessages((prev) => [...prev, botMessage]);

    // 4. Agregar opciones de continuación
    const optionsMessage = {
      sender: "bot",
      text: "🤖 ¿Qué deseas hacer ahora?\n\n- 🔄 Volver al inicio\n- ❓ Hacer otra pregunta"
    };
    setMessages((prev) => [...prev, optionsMessage]);
  };

  // Manejo de las opciones sugeridas
  const handleOption = (option) => {
    if (option === "Volver al inicio") {
      setMessages([]);
      setShowMenu(true);
    } else if (option === "Hacer otra pregunta") {
      // Simplemente esperamos que el usuario escriba otra
      const optionMessage = {
        sender: "bot",
        text: "Perfecto ✅, escribe tu nueva pregunta."
      };
      setMessages((prev) => [...prev, optionMessage]);
    }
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

      {/* Mostrar menú inicial solo si no hay mensajes */}
      {showMenu && <MenuPreguntas onSelect={handleSend} />}

      <MessageList messages={messages} />

      {/* Botones para opciones después de una respuesta */}
      {messages.length > 0 && !showMenu && (
        <div style={{ marginTop: "10px", textAlign: "center" }}>
          <button
            onClick={() => handleOption("Volver al inicio")}
            style={{
              margin: "5px",
              padding: "6px 10px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            🔄 Volver al inicio
          </button>
          <button
            onClick={() => handleOption("Hacer otra pregunta")}
            style={{
              margin: "5px",
              padding: "6px 10px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            ❓ Hacer otra pregunta
          </button>
        </div>
      )}

      <MessageInput onSend={handleSend} />
    </div>
  );
}
