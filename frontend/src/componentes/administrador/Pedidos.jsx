import React, { useState } from "react";
import Accordion from 'react-bootstrap/Accordion';

import InformacionPedidos from "./InformacionPedidos";

function Pedidos({ pedido_id, cliente, estado, fecha, total }) {
    const [mostrarInformacion, setMostrarInformacion] = useState(false);

    const verMas = () => {
        setMostrarInformacion(!mostrarInformacion);
    };

    return (
        <>
            <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0" className="pedidos-cabecera">
                    <Accordion.Header>#{pedido_id} ID pedido</Accordion.Header>
                    <Accordion.Body className="pedidos-contenedor">
                        <p className="pedidos-contenedor_informacion">Cliente: {cliente}</p>
                        <p className="pedidos-contenedor_informacion">Estado: {estado}</p>
                        <p className="pedidos-contenedor_informacion">Fecha: {fecha} </p>
                        <p className="pedidos-contenedor_informacion">Total: ${total}</p>

                        <button className="pedidos-verMas" onClick={verMas}>
                            Ver más
                        </button>
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>

            {mostrarInformacion && (
                <>
                <InformacionPedidos/>
                </>
            )}
        </>
    );
}

export default Pedidos;
