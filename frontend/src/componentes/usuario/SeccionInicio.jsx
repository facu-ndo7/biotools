import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Buscador from "./Buscador.jsx";
import { solicitarProductos } from "../../servicios/solicitarProducto.jsx";
import Producto from "./Producto.jsx";
import Carga from "../Carga.jsx";

import Personaje_intro from '../../imagenes/personaje/personaje_intro.svg';
import baner_binestar from '../../imagenes/redes biottools conflicto-33.webp';

function SeccionInicio() {
  const [productos, setProductos] = useState([]);
  const [totalProductos, setTotalProductos] = useState(0);
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 8;
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [profesionSeleccionada, setProfesionSeleccionada] = useState(null);
  const [clasificacionSeleccionada, setClasificacionSeleccionada] = useState(null);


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
      <div className="contenedor-bienvenida_fondo">
          <nav className="menu">
            <a href="#productos" className="menu-opciones">PRODUCTOS</a>
            <Link to="/recetario" className="menu-opciones">RECETARIO</Link>
            <a href="#contacto" className="menu-opciones">CONTACTO</a>
          </nav>

          <div className="payload-bienvenida">
            <div className="payload-bienvenida_contenedor">
              <p className="payload-bienvenida_titulo">¡Armá tu <b>Maletín Biotools!</b></p>
            </div>
            <p className="payload-bienvenida_descripcion">
              Encontrá las herramientas esenciales para tu bienestar y para cada especialidad
            </p>
          </div>
      </div>

      <div className="presentacion_toli">
        <div className="contenedor_toli">
          <h3 className="presentacion_toli-saludo">¡Hola, <b>soy Toli</b>!</h3>
          <img src={Personaje_intro} className="presentacion_toli-personaje"/>
        </div>

        <p className="presentacion_toli-mensaje">
          Estoy acá para ayudarte a armar tu Maletín BIO.TOOLS y elegir tus herramientas de manera fácil y sencilla.
        </p>

        <button className="presentacion_toli-btn" onClick={() => document.getElementById("productos").scrollIntoView({ behavior: "smooth" })}>Empezar a armar mi Maletín</button>
      </div>

      <div className="seccion-productos">

        <h3 className="seccion-productos_titulo" id="productos">Productos</h3>

        <div className="ae"></div>
        
        <Buscador 
          onSeleccionarProfesion={setProfesionSeleccionada}
          onSeleccionarClasificacion={setClasificacionSeleccionada}  
          onBuscar={setTextoBusqueda} 
        />

        {cargando ? (
          <Carga />
        ) : productos.length > 0 ? (
          <>
            {productos
  .filter((producto) => {
    if (textoBusqueda) {
      return producto.nombre.toLowerCase().includes(textoBusqueda.toLowerCase());
    }

    if (profesionSeleccionada && producto.profesion !== profesionSeleccionada) {
      return false;
    }

    if (clasificacionSeleccionada && producto.clasificacion !== clasificacionSeleccionada) {
      return false;
    }

    return true;
  })
  .map((producto) => (
    <Producto
      key={producto.id}
      id={producto.id}
      imagen={`http://192.168.1.7/biotools/API/controladores/productos/entradas/${producto.imagen}`}
      nombre={producto.nombre}
      precio={producto.precio}
      profesion={producto.profesion}
      clasificacion={producto.clasificacion}
    />
  ))
}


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

        <img src={baner_binestar} className="baner_bienestar"/>
      </div>
    </>
  );
}

export default SeccionInicio;
