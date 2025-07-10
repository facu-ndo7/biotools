import React from 'react';
import './App.css';
import VerMas from "./VerMas.jsx";

import Administrador from './componentes/administrador/VistaAdministrador';
import Usuario from './componentes/usuario/VistaUsuario';
import VerMas from "./VerMas.jsx";

function App() {

  return (
    <> 
      <Usuario />

      <Routes>
        <Route path="/ver-mas" element={<VerMas />} />
      </Routes>

      {/* <Administrador /> */}
    </>
  )
}

export default App
