import React, { useState, useEffect } from "react";
import { Peticion } from "./peticion";

export default function App() {
  const [contador, setContador] = useState<number>(0);
  const [datos, setDatos] = useState<Peticion[]>([]);

  const obtenerDatos = async () => {
    try {
      const resultado: Peticion[] = await fetch(
        "https://picsum.photos/v2/list?page=2&limit=25"
      ).then((res) => res.json());

      setDatos(resultado);
    } catch (error) {
      console.log("Existe un error al obtener datos", error);
    }
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  return (
    <div
      style={{
        padding: 24,
        border: "4px solid red",
        background: "#fffbe6",
        color: "#111",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      }}
      className="container"
    >
      <h1 className="display-5">Galeria de Imagenes</h1>

      <div style={{ marginTop: 20 }}>
        {datos.map((dato) => (
          <div key={dato.id} style={{ marginBottom: 20 }}>
            <h2>{dato.author}</h2>
            <img
              src={dato.download_url}
              alt={dato.author}
              style={{ width: "300px", borderRadius: "8px" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
