import React from "react";

const categorias = {
  "🧠 Conceptos básicos": [
    "¿Qué es la sexualidad?",
    "¿Qué es el consentimiento?",
    "¿Qué es un método anticonceptivo?"
  ],
  "🦠 ITS (Infecciones de transmisión sexual)": [
    "¿Qué son las ITS?",
    "¿Cuáles son las ITS más comunes?",
    "¿Cómo prevenir el VIH?"
  ],
  "💊 Métodos anticonceptivos": [
    "¿Qué métodos anticonceptivos existen?",
    "¿Qué es el preservativo y cómo se usa?",
    "¿Qué es el DIU?"
  ]
};

export default function MenuPreguntas({ onSelect }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <h3 style={{ textAlign: "center" }}>📌 Temas que puedes preguntar</h3>
      {Object.entries(categorias).map(([categoria, preguntas], idx) => (
        <div key={idx} style={{ margin: "10px 0" }}>
          <h4>{categoria}</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {preguntas.map((q, i) => (
              <li key={i} style={{ margin: "4px 0" }}>
                <button
                  onClick={() => onSelect(q)}
                  style={{
                    background: "#e0f0ff",
                    border: "1px solid #99ccee",
                    borderRadius: "6px",
                    padding: "6px 10px",
                    cursor: "pointer",
                    width: "100%",
                    textAlign: "left"
                  }}
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
