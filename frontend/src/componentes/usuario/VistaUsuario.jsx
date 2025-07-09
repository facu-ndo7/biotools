import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Producto from "../Producto";
import BotonFiltrar from './BotonFiltrar'
import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg'
import LogoUsuario from '../../iconos/usuario.png'
import LogoCarrito from '../../iconos/carrito.png'
import BiotoolsFooter from '../../imagenes/BIOTOOLS-22.svg'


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
  
  useEffect(() => {
    configurarBackground(location.pathname);
  }, [location.pathname]);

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
             
          </div>
            
          <footer className='footer'>
            <img className='cabecera-imagen_logo' src={BiotoolsFooter}/>
            {/* <div className='redes'></div> */}
          </footer>
        </>
    )
}

export default Usuario;