import React, { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Routes, Route } from "react-router-dom";


import Administrador from './componentes/administrador/VistaAdministrador';
import Usuario from './componentes/usuario/VistaUsuario';
import Register from './componentes/Login_Register';

function App() {


  return (
    <> 
      {/* <Administrador /> */}

        <Routes>
          <Route path='/' element={<Register/>}/>
          <Route path='/inicio/*' element={<Usuario/>}/>
        </Routes>
    </>
  )
}

export default App
