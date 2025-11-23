import React from 'react';
import './Carga.css'; 

function Carga() {
  return (
    <div className="loader-overlay">
      <div className="loader-spinner"></div>
      <p className="loader-text">Cargando productos...</p>
    </div>
  );
}

export default Carga;
