import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';


import Administrador from './componentes/administrador/VistaAdministrador';
import Usuario from './componentes/usuario/VistaUsuario';

function App() {

  return (
    <> 
      <Usuario />
      {/* <Administrador />  */}
    </>
  )
}

export default App
