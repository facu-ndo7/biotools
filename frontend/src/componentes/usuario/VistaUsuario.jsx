import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Inicio from "./Inicio";
import VerMas from "./VerMas";

import LogoMenu from '../../iconos/icono_menuUsuario.png'
import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg'
import LogoUsuario from '../../iconos/usuario.png'
import BiotoolsFooter from '../../imagenes/BIOTOOLS-22.svg'
import Carrito from "./Carrito";

/**
 @param {string} pathname 
 */

function configurarBackground(pathname) {
  let background = "";
  switch (pathname) {
    case "/ver-mas":
    background = 'white';
    break;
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
              {location.pathname === '/' ? (
                <>
                  <img className='cabecera-imagen_logo' src={BiotoolsHeader}/>
                  <img className='cabecera-imagen_icono' src={LogoUsuario}/>
                  <Carrito />
                </>
              ) : (
                <>
                  <img className="verMas-imagen_menu" src={LogoMenu}/>
                  <img className='verMas-imagen_logo' src={BiotoolsHeader}/>
                  <img className='verMas-imagen_icono' src={LogoUsuario}/>
                  <Carrito />
                </>
              )}
          </header>

          <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/ver-mas" element={<VerMas />} />
          </Routes>

          <footer className='footer'>
            <img className='cabecera-imagen_logo' src={BiotoolsFooter}/>
          </footer>
        </>
    )
}

export default Usuario;