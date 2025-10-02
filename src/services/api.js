// src/services/api.js
import axios from "axios";

const API_URL = "http://localhost:4000/api/chat"; // nuestro backend

export const sendMessage = async (message) => {
  try {
    const response = await axios.post(API_URL, { question: message });
    return response.data; // { answer: "...respuesta..." }
  } catch (error) {
    console.error("❌ Error al conectar con el backend:", error);
    return { answer: "Hubo un error al conectar con el servidor." };
  }
};
