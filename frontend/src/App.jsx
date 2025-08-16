import React, { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Routes, Route, useLocation } from "react-router-dom";
import Administrador from './componentes/administrador/VistaAdministrador';
import Usuario from './componentes/usuario/VistaUsuario';
import { Register, Login } from './componentes/Login_Register';
import cambiarBackground from './servicios/cambiarBackground';
import Recetario from './componentes/usuario/recetario/VistaRecetario';

import LogoBiotools from './imagenes/BIOTOOLS-19.svg';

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
          <Route path='/recetario/*' element={<Recetario />}/>
        </Routes>
    </>
  )
}

export default App;
