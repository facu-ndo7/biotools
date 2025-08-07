import React, { useState, useRef, useEffect } from "react";
import lupa from "../../iconos/buscador.png";

import Carrito from "./Carrito";

function Buscador() {
  const [filtrosVisibles, setFiltrosVisibles] = useState(false);
  const [profesiones, setProfesiones] = useState([]);

  const botonFiltrarRef = useRef(null);
  const contenedorFiltrosRef = useRef(null);

  const mostrarFiltros = () => {
    setFiltrosVisibles(true);
  };

  useEffect(() => {
    const detectarClickFuera = (event) => {
      if (
        contenedorFiltrosRef.current &&
        !contenedorFiltrosRef.current.contains(event.target) &&
        botonFiltrarRef.current &&
        !botonFiltrarRef.current.contains(event.target)
      ) {
        setFiltrosVisibles(false);
      }
    };

    document.addEventListener("mousedown", detectarClickFuera);
    return () => {
      document.removeEventListener("mousedown", detectarClickFuera);
    };
  }, []);

  useEffect(() => {
    fetch("http://localhost:8080/API/index.php/profesiones-solicitar")
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("Error al cargar las profesiones");
        }
        return respuesta.json();
      })
      .then((data) => setProfesiones(data))
      .catch((error) => {
        console.error("Error al cargar las profesiones:", error);
      });
  }, []);

  return (
    <>
      <div className="contenedor-buscador">
        <button
          ref={botonFiltrarRef}
          className="contenedor-buscador_boton"
          onClick={mostrarFiltros}
        >
          FILTRAR
        </button>

        {/* <input
          type="text"
          className="contenedor-buscador_busqueda"
          placeholder="Buscar..."
        /> */}
        <img
          src={lupa}
          className="contenedor-buscador_lupa"
          alt="Ícono de lupa"
        />

        <Carrito className={"contenedor-contadorProductos_cantidad"}/>
      </div>

      {filtrosVisibles && (
        profesiones.length > 0 ? (
          <div className="contenedor-filtros" ref={contenedorFiltrosRef}>
            {profesiones.map((profesion, index) => (
              <label className="contenedor-filtros_opcion" key={index}>
                <input type="checkbox" /> {profesion.nombre}
              </label>
            ))}
          </div>
        ) : (
          <p>Cargando profesiones...</p>
        )
      )}
    </>
  );
}

export default Buscador;
