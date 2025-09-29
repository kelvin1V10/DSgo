import { useEffect, useState } from "react";

export function Inventario() {
  const [figurinha, setFigurinha] = useState([]);

  useEffect(() => {
    const armazenado = JSON.parse(localStorage.getItem("inventario")) || [];
    setFigurinha(armazenado);
  }, []);

  return (
    <div className="inventario">
      <h2>Inventário</h2>

      {figurinha.length === 0 ? (
        <p className="vazio">Não há figurinha ainda</p>
      ) : (
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center"
        }}>
          {figurinha.map((f) => (
            <div key={f.id} style={{
              width: "100px",
              textAlign: "center",
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "5px",
              background: "#f8f8f8"
            }}>
              <img 
                src={f.imagem} 
                alt={f.nome} 
                style={{ width: "80px", height: "80px", objectFit: "cover", marginBottom: "5px" }} 
              />
              <p style={{ fontSize: "12px", margin: 0 }}>{f.nome}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
