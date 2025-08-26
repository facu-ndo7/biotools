import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Recetario from "./Recetario";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

function RecetarioFinal() {
  const [paciente, setPaciente] = useState("");
  const [implementacion, setImplementacion] = useState("");
  const [productos, setProductos] = useState([]);
  const navegar = useNavigate();
  const recetarioRef = useRef();

  useEffect(() => {
    const datosGuardados = localStorage.getItem("recetarioCreacion");
    if (datosGuardados) {
      const { paciente, recomendaciones, productos } = JSON.parse(datosGuardados);
      setPaciente(paciente);
      setImplementacion(recomendaciones);
      setProductos(productos);
    }
  }, []);

  const generarPDF = async () => {
    const element = recetarioRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Recetario-${paciente}.pdf`);
  };

  return (
    <>
      <div>
        <h1><b>¡Listo!</b></h1>
        <p>Ya podés compartir el kit con {paciente}</p>
      </div>

      <div ref={recetarioRef}>
        <Recetario 
          paciente={paciente} 
          implementacion={implementacion} 
          productos={productos}
        />
      </div>

      <div>
        <p>Elegí cómo enviarlo</p>
      </div>

      <button onClick={generarPDF}>Descargar PDF</button>
      <button onClick={() => navegar("/recetario")}>Volver</button>
    </>
  );
}

export default RecetarioFinal;
