import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";

import Inicio from "./Inicio";
import VerMas from "./VerMas";

import LogoMenu from '../../iconos/icono_menuUsuario.png';
import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg';
import LogoUsuario from '../../iconos/usuario.png';
import BiotoolsFooter from '../../imagenes/BIOTOOLS-22.svg';
import Carrito from "./Carrito";

function Usuario () {
  const ubicacion = useLocation();
  const navegar = useNavigate();
  
  useEffect(() => {
    if (ubicacion.pathname == '/ver-mas') {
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
                  <Carrito />
                </>
              ) : (
                <>
                  <img className="verMas-imagen_menu" src={LogoMenu}/>
                  <img className='verMas-imagen_logo' src={BiotoolsHeader} onClick={() => navegar('/')}/>
                  <img className='verMas-imagen_icono' src={LogoUsuario}/>
                  <Carrito />
                </>
              )}
          </header>

          <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/ver-mas" element={<VerMas />} />
          </Routes>

          <footer className='footer' id='contacto'>
            <img className='cabecera-imagen_logo' src={BiotoolsFooter}/>
          </footer>
        </>
    )
}

export default Usuario;