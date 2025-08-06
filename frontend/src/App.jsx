import React, { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Routes, Route } from "react-router-dom";


import Administrador from './componentes/administrador/VistaAdministrador';
import Usuario from './componentes/usuario/VistaUsuario';
import { Register, Login } from './componentes/Login_Register';

function App() {


  return (
    <> 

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
