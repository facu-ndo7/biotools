import React, { useEffect, useState } from "react";

import Buscador from "./Buscador.jsx";
import { solicitarProductos } from "../../servicios/solicitarProducto.jsx";
import Producto from "./Producto.jsx";
import Carga from "../Carga.jsx";

function SeccionInicio() {
  const [productos, setProductos] = useState([]);
  const [textoBusqueda, setTextoBusqueda] = useState("");

  useEffect(() => {
    async function cargarProductos() {
      const data = await solicitarProductos();
      if (data) setProductos(data);
    }
    cargarProductos();
  }, []);

  // Filtrar productos por nombre según texto de búsqueda
  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(textoBusqueda.toLowerCase())
  );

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
        <Buscador onBuscar={setTextoBusqueda} />

        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((producto) => (
            <Producto
              key={producto.id}
              id={producto.id}
              imagen={`http://localhost:8080/API/controladores/productos/entradas/${producto.imagen}`}
              nombre={producto.nombre}
              precio={producto.precio}
              profesion={producto.profesion}
            />
          ))
        ) : (
          <Carga />
        )}
      </div>
    </>
  );
}

export default SeccionInicio;
