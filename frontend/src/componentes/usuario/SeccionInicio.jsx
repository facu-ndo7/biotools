import React, { useEffect, useState } from "react";
import Buscador from "./Buscador.jsx";
import { solicitarProductos } from "../../servicios/solicitarProducto.jsx";
import Producto from "./Producto.jsx";
import Carga from "../Carga.jsx";

function SeccionInicio() {
  const [productos, setProductos] = useState([]);
  const [totalProductos, setTotalProductos] = useState(0);
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 8;
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarProductos() {
      setCargando(true);
      const data = await solicitarProductos(paginaActual, productosPorPagina, textoBusqueda);
      if (data) {
        setProductos(data.productos);
        setTotalProductos(data.total);
      }
      setCargando(false);
    }
    cargarProductos();
  }, [paginaActual, textoBusqueda]);

  const totalPaginas = Math.ceil(totalProductos / productosPorPagina);

  return (
    <>
      <nav className="menu">
        <a href="#" className="menu-opciones">INICIO</a>
        <a href="#productos" className="menu-opciones">PRODUCTOS</a>
        <a href="#contacto" className="menu-opciones">CONTACTO</a>
      </nav>

      <div className="payload-bienvenida">
        <div className="payload-bienvenida_contenedor">
          <p className="payload-bienvenida_titulo">Armá tu Maletín</p>
          <p className="payload-bienvenida_titulo">Biotools</p>
        </div>
        <p className="payload-bienvenida_descripcion">
          Encontrá las herramientas esenciales para
        </p>
        <p className="payload-bienvenida_descripcion">
          tu bienestar y para cada especialidad
        </p>
        <div className="contenedor-bienvenida_fondo"></div>
      </div>

      <div className="seccion-productos" id="productos">
        <Buscador onBuscar={(texto) => {
          setPaginaActual(1); // Reinicia a la primera página al buscar
          setTextoBusqueda(texto);
        }} />

        {cargando ? (
          <Carga />
        ) : productos.length > 0 ? (
          <>
            {productos.map((producto) => (
              <Producto
                key={producto.id}
                id={producto.id}
                imagen={`http://localhost:8080/API/controladores/productos/entradas/${producto.imagen}`}
                nombre={producto.nombre}
                precio={producto.precio}
                profesion={producto.profesion}
              />
            ))}
            <div className="paginacion">
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  onClick={() => setPaginaActual(num)}
                  className={`paginacion-opciones ${paginaActual === num ? "pagina-activa" : ""}`}
                >
                  {num}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p>No se encontraron productos.</p>
        )}
      </div>
    </>
  );
}

export default SeccionInicio;
