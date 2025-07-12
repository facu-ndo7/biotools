import React from 'react';
import Accordion from 'react-bootstrap/Accordion';

function ColoresOpcion () {
    return(
        <>
            <div className="container mt-4">
                <Accordion defaultActiveKey="0" className='contenedor-colores'>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Colores</Accordion.Header>

                        <Accordion.Body>
                            <button className="btn btn-outline-dark m-1">Blanco</button>
                            <button className="btn btn-outline-dark m-1">Amarillo</button>
                            <button className="btn btn-outline-dark m-1">Rojo</button>
                        </Accordion.Body>

                    </Accordion.Item>
                </Accordion>
            </div>
        </>
    )
}

export default ColoresOpcion