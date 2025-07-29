import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";

import SeccionInicio from "./SeccionInicio";
import SeccionVerMas from "./SeccionVerMas";
import SeccionCarrito from "./SeccionCarrito";
import SeccionFactura from "./SeccionFactura";

import LogoMenu from '../../iconos/icono_menuUsuario.png';
import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg';
import LogoUsuario from '../../iconos/usuario.png';
import BiotoolsFooter from '../../imagenes/BIOTOOLS-22.svg';
import Carrito from "./Carrito";

function Usuario () {
  const ubicacion = useLocation();
  const navegar = useNavigate();
  
  useEffect(() => {
    if (ubicacion.pathname == '/ver-mas' || ubicacion.pathname == '/carrito' || ubicacion.pathname == '/factura') {
      document.body.style.background = 'white';
    } else {
      document.body.style.background = 'linear-gradient(to bottom, #73C8BE 0%, #FFFFFF 85%, #73C8BE 100%)';
    }
  }, [ubicacion.pathname]);

    return(
        <>
          <header className='cabecera'>
              {ubicacion.pathname === '/' ? (
                <>
                  <img className='cabecera-imagen_logo' src={BiotoolsHeader}/>
                  <img className='cabecera-imagen_icono' src={LogoUsuario}/>
                  <Carrito onClick={() => navegar('/carrito')}/>
                </>
              ) : (
                <>
                  <img className="verMas-imagen_menu" src={LogoMenu}/>
                  <img className='verMas-imagen_logo' src={BiotoolsHeader} onClick={() => navegar('/')}/>
                  <img className='verMas-imagen_icono' src={LogoUsuario}/>
                  <Carrito onClick={() => navegar('/carrito')}/>
                </>
              )}
          </header>

          <Routes>
              <Route path="/" element={<SeccionInicio />} />
              <Route path="/ver-mas" element={<SeccionVerMas />} />
              <Route path="/carrito" element={<SeccionCarrito />} />
              <Route path="/factura" element={<SeccionFactura />} />
          </Routes>

          <footer className='footer' id='contacto'>
            <img className='cabecera-imagen_logo' src={BiotoolsFooter}/>
          </footer>
        </>
    )
}

export default Usuario;