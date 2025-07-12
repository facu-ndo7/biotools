import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Inicio from "./Inicio";
import VerMas from "./VerMas";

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
          <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/ver-mas" element={<VerMas />} />
          </Routes>
        </>
    )
}

export default Usuario;