import React, { useState, useRef, useEffect } from "react";
import lupa from "../../iconos/buscador.png";

import Carrito from "./Carrito";
import solicitarProfesiones from "../../servicios/solicitarProfesiones";

function Buscador({ onSeleccionarProfesion, onSeleccionarClasificacion, onBuscar }) {
  const [filtrosVisibles, setFiltrosVisibles] = useState(false);
  const [profesiones, setProfesiones] = useState([]);
  const [clasificacion, setClasificacion] = useState(null);
  const [seleccionado, setSeleccionado] = useState(null);
  const [texto, setTexto] = useState("");

  const botonFiltrarRef = useRef(null);
  const contenedorFiltrosRef = useRef(null);
  const inputRef = useRef(null); // referencia al input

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
    async function cargarProfesiones() {
      const carga = await solicitarProfesiones();
      setProfesiones(carga);
    }
    cargarProfesiones();
  }, []);

  const manejarCheckbox = (id) => {
    setSeleccionado(id);
    onSeleccionarProfesion(id);
    setTexto("");
    onBuscar("");
    setClasificacion(null); // reset al cambiar de profesión
    onSeleccionarClasificacion(null);
  };

  const manejarCambioTexto = (e) => {
    const nuevoTexto = e.target.value;
    setTexto(nuevoTexto);
    onBuscar(nuevoTexto);
    setSeleccionado(null);
    setClasificacion(null);
    onSeleccionarProfesion(null);
    onSeleccionarClasificacion(null);
  };

  const manejarClasificacion = (valor) => {
    const nueva = clasificacion === valor ? null : valor;
    setClasificacion(nueva);
    onSeleccionarClasificacion(nueva);
  };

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
          ref={inputRef} // referencia aplicada
          type="text"
          value={texto}
          onChange={manejarCambioTexto}
          className="contenedor-buscador_input"
        />

        <img
          src={lupa}
          className="contenedor-buscador_lupa"
          alt="Ícono de lupa"
          onMouseDown={(e) => {
            e.preventDefault(); // evita que pierda el foco
            inputRef.current?.focus();
          }}
        />

        <Carrito className={"contenedor-contadorProductos_cantidad"} />
      </div>

      {filtrosVisibles &&
        (profesiones.length > 0 ? (
          <div className="contenedor-filtros" ref={contenedorFiltrosRef}>
            <div className="contenedor-filtros_opcion">
              <label>
                <input
                  className="contenedor-filtros_opcion-profesion"
                  type="checkbox"
                  checked={seleccionado === null}
                  onChange={() => manejarCheckbox(null)}
                />
                <span>Todos</span>
              </label>
            </div>

            {profesiones.map((profesion, index) => (
              <div key={index} className="contenedor-filtros_opcion">
                <label>
                  <input
                    className="contenedor-filtros_opcion-profesion"
                    type="checkbox"
                    checked={seleccionado === profesion.id}
                    onChange={() => manejarCheckbox(profesion.id)}
                  />
                  <span className="opcionProfesion_nombre">{profesion.nombre}</span>
                </label>

                {seleccionado === profesion.id && (
                  <div className="sub-opciones">
                    <label className="sub-opciones_opciones">
                      <input
                        className="sub-opciones_opciones-input"
                        type="checkbox"
                        checked={clasificacion === "Set"}
                        onChange={() => manejarClasificacion("Set")}
                      />
                      <span className="opcion_nombre">Set</span>
                    </label>
                    <label className="sub-opciones_opciones">
                      <input
                        className="sub-opciones_opciones-input"
                        type="checkbox"
                        checked={clasificacion === "Kit"}
                        onChange={() => manejarClasificacion("Kit")}
                      />
                      <span className="opcion_nombre">Kit</span>
                    </label>
                    <label className="sub-opciones_opciones">
                      <input
                        className="sub-opciones_opciones-input"
                        type="checkbox"
                        checked={clasificacion === "Producto"}
                        onChange={() => manejarClasificacion("Producto")}
                      />
                      <span className="opcion_nombre">Producto</span>
                    </label>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p>Cargando profesiones...</p>
        ))}
    </>
  );
}

export default Buscador;
