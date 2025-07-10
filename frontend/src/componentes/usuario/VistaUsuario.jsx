import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";


import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg'
import LogoUsuario from '../../iconos/usuario.png'
import LogoCarrito from '../../iconos/carrito.png'
import BiotoolsFooter from '../../imagenes/BIOTOOLS-22.svg'

import Buscador from "./Buscador";
import { solicitarProductos } from "../../servicios/solicitarProducto.jsx";
import Producto from "../Producto.jsx";



/**
 @param {string} pathname 
 */

function configurarBackground(pathname) {
  let background = "";
  switch (pathname) {
    case "/ver-mas":
    background = 'white';
    default:
    background = "linear-gradient(#73C8BE, #FFFFFF)";
  }

    document.body.style.background = background;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";
}

function Usuario () {
  const location = useLocation();
  const navegar = useNavigate();
  const [productos, setProductos] = useState([]);
  
  useEffect(() => {
    configurarBackground(location.pathname);
  }, [location.pathname]);
  
  useEffect(() => {
    async function cargarProductos() {
      const data = await solicitarProductos();
        if (data) setProductos(data);
      }
      cargarProductos();
    }, []);

    return(
        <>
          <header className='cabecera'>
            <img className='cabecera-imagen_logo' src={BiotoolsHeader}/>
            <img className='cabecera-imagen_icono' src={LogoUsuario}/>
            <img className='cabecera-imagen_icono' src={LogoCarrito}/>
          </header>

          <nav className='menu'>
            <a href="#" className="menu-opciones">INICIO</a>
            <a href="#" className="menu-opciones">PRODUCTOS</a>
            <a href="#" className="menu-opciones">CONTACTO</a>
          </nav>
            
          <div className='payload-bienvenida'>
              <div className='payload-bienvenida_contenedor'>
                <p className='payload-bienvenida_titulo'>Armá tu Maletín</p> 
                <p className='payload-bienvenida_titulo'>Biotools</p> 
              </div>
              <p className='payload-bienvenida_descripcion'>Encontrá las herramientas esenciales para</p>
              <p className='payload-bienvenida_descripcion'>tu bienestar y para cada especialidad</p>
          </div>
            
          <div className='seccion-productos'>
            <Buscador />

            {productos.length > 0 ? (
              productos.map((producto) => (
                <Producto
                  key={producto.id}
                  imagen={`http://localhost:8080/API/controladores/productos/${producto.imagen}`}
                  nombre={`${producto.producto}`}
                  precio={`${producto.precio}`}
                />
              ))
            ) : (
              <p>No se encontraron productos XD</p>
            )}
          </div>
            
          <footer className='footer'>
            <img className='cabecera-imagen_logo' src={BiotoolsFooter}/>
          </footer>
        </>
    )
}

export default Usuario;