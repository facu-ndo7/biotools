import React, { useState, useEffect } from 'react';
import Accordion from 'react-bootstrap/Accordion';
import { useParams, useSearchParams } from 'react-router-dom';

function ColoresOpcion({ onColorSeleccionado }) {
  const [coloresInfo, setColoresInfo] = useState([]);
  const [colorSeleccionado, setColorSeleccionado] = useState(null);

  const { id } = useParams();

  async function solicitarColores() {
    try {
      const solicitud = await fetch('http://192.168.1.25/biotools/API/index.php/colores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: Number(id) })
      });

      if (!solicitud.ok) throw new Error('Error al procesar la solicitud');

      const colores = await solicitud.json();
      setColoresInfo(colores);
    } catch (error) {
      console.log(error.message);
    }
  }

  function seleccionarColor(color) {
    setColorSeleccionado(color);
    onColorSeleccionado(color);
  }

  useEffect(() => {
    solicitarColores();
  }, [id]);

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
                    className={`btn m-1 ${colorSeleccionado === color.color ? 'btn-dark text-white' : 'btn-outline-dark'}`}
                    onClick={() => seleccionarColor(color.color)}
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
