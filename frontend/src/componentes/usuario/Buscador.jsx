import React, { useState, useRef, useEffect } from "react";
import lupa from "../../iconos/buscador.png";

function Buscador() {
  const [filtrosVisibles, setFiltrosVisibles] = useState(false);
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

        <input
          type="text"
          className="contenedor-buscador_busqueda"
          placeholder="Buscar..."
        />
        <img
          src={lupa}
          className="contenedor-buscador_lupa"
          alt="Ícono de lupa"
        />
      </div>

      {filtrosVisibles && (
        <div className="contenedor-filtros" ref={contenedorFiltrosRef}>
          <label className="contenedor-filtros_opcion">
            <input type="checkbox" /> Opción 1
          </label>
          <label className="contenedor-filtros_opcion">
            <input type="checkbox" /> Opción 2
          </label>
          <label className="contenedor-filtros_opcion">
            <input type="checkbox" /> Opción 3
          </label>
        </div>
      )}
    </>
  );
}

export default Buscador;
