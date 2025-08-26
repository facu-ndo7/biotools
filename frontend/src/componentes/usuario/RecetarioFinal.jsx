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

  useEffect(() => {
    if (paciente && productos.length > 0) {
      setTimeout(() => {
        generarPDF();
      }, 200);
    }
  }, [paciente, productos]);

  return (
    <>
      <div className="contenedor_final">
        <h1 className="contenedor_final-saludo"><b>¡Listo!</b></h1>
        <p className="contenedor_final-mensaje"><i>Ya podés compartir el recetario con {paciente}</i></p>
      </div>

      <div 
        ref={recetarioRef} 
        style={{ position: "absolute", left: "-9999px", top: "-9999px" }}
      >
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
