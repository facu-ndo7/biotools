import React, { useEffect, useState } from "react";
import { solicitarProductosAdministrador } from "../../servicios/solicitarProducto";
import {useNavigate} from "react-router-dom";
import Recetario from "./Recetario";
import { usePDF } from "react-to-pdf";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function RecetarioCreacion() {
  const [productos, setProductos] = useState([]);
  const [clasificacionFiltrada, setClasificacionFiltrada] = useState("Todo");
  const [paciente, setPaciente] = useState("");
  const [recomendaciones, setRecomendaciones] = useState("");
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);

  const { toPDF, targetRef } = usePDF({ filename: `recomendacion-${paciente}.pdf` });

  const navegar = useNavigate();

  useEffect(() => {
    async function obtenerProductos() {
      const productosObtenidos = await solicitarProductosAdministrador();
      if (productosObtenidos) setProductos(productosObtenidos);
    }
    obtenerProductos();
  }, []);

  const productosFiltrados = productos.filter(producto => {
    if (clasificacionFiltrada === "Todo") return true;
    return producto.clasificacion === clasificacionFiltrada;
  });

  const botonClase = (nombreBoton) => 
    `contenedor_creacion-btn ${clasificacionFiltrada === nombreBoton ? "activo" : ""}`;

    const manejarCheck = (productoNombre) => {
      setProductosSeleccionados(prev => {
        if (prev.includes(productoNombre)) {
        return prev.filter(nombre => nombre !== productoNombre);
      } else {
        return [...prev, productoNombre];
      }
    });
  };

  const generarPDF = async () => {
    const element = targetRef.current;

    // Render a imagen
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    // Crear PDF
    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Convertir a Blob
    return pdf.output("blob");
  };


  const crearRecetario = async () => {
  localStorage.setItem('paciente', paciente);
  const pacienteLimpio = paciente.replace(/\s+/g, "");
  const blob = await generarPDF();

  const formData = new FormData();
  formData.append("pdf", blob, `recomendacion-${pacienteLimpio}.pdf`);
  formData.append("paciente", pacienteLimpio);

  const respuesta = await fetch("http://192.168.1.25/biotools/API/index.php/guardar-recetario", {
    method: "POST",
    body: formData,
  });

  const data = await respuesta.json();
  console.log(data.url);
  localStorage.setItem('url_recetario', data.url);

  navegar("finalizar");
};



  return (
    <>
      <h1 className="recetarioCreacion_titulo"><b>Nueva</b> recomendación</h1>

      <input
        className="recetarioCreacion_paciente"
        placeholder="¿Para quién es esta recomendación?"
        value={paciente}
        onChange={(e) => setPaciente(e.target.value)}
      />

      <div className="contenedor_creacion">
        <button
          className={botonClase("Todo")}
          onClick={() => setClasificacionFiltrada("Todo")}
        >
          Todo
        </button>
        <button
          className={botonClase("Kit")}
          onClick={() => setClasificacionFiltrada("Kit")}
        >
          Kit
        </button>
        <button
          className={botonClase("Set")}
          onClick={() => setClasificacionFiltrada("Set")}
        >
          Set
        </button>

        <div className="contenedor_creacion-productos">
          {productosFiltrados.length === 0 ? (
            <p>No hay productos disponibles</p>
          ) : (
            productosFiltrados.map((producto) => (
              <div key={producto.id} className="producto-item">
                <p className="producto_nombre">{producto.nombre}</p>
                <input
                  type="checkbox"
                  className="contenedor_creacion-productosSeleccionado"
                  checked={productosSeleccionados.includes(producto.nombre)}
                  onChange={() => manejarCheck(producto.nombre)}
                />
              </div>
            ))
          )}
        </div>
      </div>

      <label className="recetarioCreacion_implementar">Recomendaciones para implementar</label>
      <textarea
        className="recetarioCreacion_descripciones"
        value={recomendaciones}
        onChange={(e) => setRecomendaciones(e.target.value)}
      ></textarea>

      <button className="recetarioCreacion_btn" onClick={crearRecetario}>
        GUARDAR
      </button>

      <div ref={targetRef} style={{ position: "absolute", left: "-9999px" }}>
        <Recetario 
          paciente={paciente} 
          implementacion={recomendaciones} 
          productos={productosSeleccionados}
        />
      </div>
    </>
  );
}

export default RecetarioCreacion;
