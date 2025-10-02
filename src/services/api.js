import axios from 'axios';
const API_URL = 'http://localhost:4000/api/chat'; // apunta al backend

export const sendMessage = async (message) => {
  try {
    const { data } = await axios.post(API_URL, { question: message });
    return data; // { answer, source }
  } catch (err) {
    console.error(err);
    return { answer: 'Error al conectar con el servidor.' };
  }
};
