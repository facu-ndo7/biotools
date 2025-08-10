import React, { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Routes, Route, useLocation } from "react-router-dom";
import Administrador from './componentes/administrador/VistaAdministrador';
import Usuario from './componentes/usuario/VistaUsuario';
import { Register, Login } from './componentes/Login_Register';

import LogoBiotools from './imagenes/BIOTOOLS-19.svg';

const fondosPorRuta = {
  "/administrador/pedidos": "linear-gradient(#FFC281, #FFFFFF)",
  "/administrador/clientes": "linear-gradient(90deg, rgba(209, 193, 220, 1) 29%, rgba(163, 179, 204, 1) 80%, rgba(146, 174, 198, 1) 100%, rgba(164, 198, 169, 1) 93%, rgba(115, 200, 190, 1) 100%)",
  "/administrador/reclamos": "pink",
  "/administrador/agregar-productos": "linear-gradient(#FFFFFF, rgb(130, 223, 212))",
  "/": 'linear-gradient(to bottom, #73C8BE 0%, #FFFFFF 85%, #73C8BE 100%)',
  "/ver-mas": "white",
  "/carrito": "white",
  "/factura": "white", 
  default: "linear-gradient(#73C8BE, #FFFFFF)",
};

function cambiarBackground(pathname) {
  const fondo = fondosPorRuta[pathname] || fondosPorRuta.default;
  Object.assign(document.body.style, {
    background: fondo,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
  });
}


function App() {
  const location = useLocation();

  useEffect(() => {
    cambiarBackground(location.pathname);
  }, [location.pathname]);

  return (
    <>

    {(location.pathname === '/login' || location.pathname === '/registro') && (
      <>
      <header className='appHeader'>
        <img src={LogoBiotools} className='appHeader-logo'/>
      </header>
      </>
    )}

        <Routes>
          <Route path='/*' element={<Usuario/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/registro' element={<Register/>}/>
          <Route path='/administrador/*' element={<Administrador/>}/>
        </Routes>
    </>
  )
}

export default App
