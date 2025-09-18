import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Recetario from "./Recetario";
import { usePDF } from "react-to-pdf";

function RecetarioFinal() {
  const [paciente, setPaciente] = useState("");
  const [implementacion, setImplementacion] = useState("");
  const [productos, setProductos] = useState([]);
  const navegar = useNavigate();

  const targetRef = useRef();
  const { toPDF } = usePDF({ filename: `Recetario-${paciente}.pdf` });

  useEffect(() => {
    const datosGuardados = localStorage.getItem("recetarioCreacion");
    if (datosGuardados) {
      const { paciente, recomendaciones, productos } = JSON.parse(datosGuardados);
      setPaciente(paciente);
      setImplementacion(recomendaciones);
      setProductos(productos);
    }
  }, []);

  useEffect(() => {
    if (paciente && productos.length > 0) {
      setTimeout(() => {
        toPDF();
      }, 200); // un pequeño delay para asegurar que el componente se renderizó
    }
  }, [paciente, productos, toPDF]);

  return (
    <>
      <div className="contenedor_final">
        <h1 className="contenedor_final-saludo"><b>¡Listo!</b></h1>
        <p className="contenedor_final-mensaje"><i>Ya podés compartir el recetario con {paciente}</i></p>
      </div>

      <div ref={targetRef} style={{ position: "absolute", left: "-9999px" }}>
        <Recetario 
          paciente={paciente} 
          implementacion={implementacion} 
          productos={productos}
        />
      </div>

      <button className="contenedor_final-btn" onClick={() => navegar("/recetario")}>Volver</button>
    </>
  );
}

export default RecetarioFinal;
