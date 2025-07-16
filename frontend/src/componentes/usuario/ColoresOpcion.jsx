import React, { useState } from 'react';
import Accordion from 'react-bootstrap/Accordion';

function ColoresOpcion () {
  
    function guardarColor (color) {
        sessionStorage.setItem('color', color)
    }
    return(
        <>
            <div className="container mt-4">
                <Accordion defaultActiveKey="0" className='contenedor-colores'>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Colores</Accordion.Header>

                        <Accordion.Body>
                            <button className="btn btn-outline-dark m-1" value={'blanco'} onClick={(e) => guardarColor(e.target.value)}>Blanco</button>
                            <button className="btn btn-outline-dark m-1" value={'amarillo'} onClick={(e) => guardarColor(e.target.value)}>Amarillo</button>
                            <button className="btn btn-outline-dark m-1" value={'rojo'} onClick={(e) => guardarColor(e.target.value)}>Rojo</button>
                        </Accordion.Body>

                    </Accordion.Item>
                </Accordion>
            </div>
        </>
    )
}

export default ColoresOpcion