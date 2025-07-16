import React, { useState, useEffect } from 'react';
import Accordion from 'react-bootstrap/Accordion';

function ColoresOpcion() {
  const [coloresInfo, setColoresInfo] = useState([]);

  useEffect(() => {
    solicitarColores();
  }, []);

  async function solicitarColores() {
    const producto_id = sessionStorage.getItem('productoId');

    try {
      const solicitud = await fetch('http://localhost:8080/API/index.php/colores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: Number(producto_id) })
      });

      if (!solicitud.ok) throw new Error('Error al procesar la solicitud');

      const colores = await solicitud.json();
      setColoresInfo(colores);
    } catch (error) {
      console.log(error.message);
    }
  }

  function guardarColor(color) {
    sessionStorage.setItem('color', color);
  }

  return (
    <div className="container mt-4">
      <Accordion defaultActiveKey="0" className="contenedor-colores">
        <Accordion.Item eventKey="0">
          <Accordion.Header>Colores</Accordion.Header>
          <Accordion.Body>
            {coloresInfo.length > 0 ? (
              coloresInfo
                .filter((color) => Number(color.cantidad) > 0)
                .map((color, index) => (
                  <button
                    key={index}
                    className="btn btn-outline-dark m-1"
                    value={color.color}
                    onClick={(e) => guardarColor(e.target.value)}
                  >
                    {color.color}
                  </button>
                ))
            ) : (
              <p>No hay colores disponibles</p>
            )}
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}

export default ColoresOpcion;
