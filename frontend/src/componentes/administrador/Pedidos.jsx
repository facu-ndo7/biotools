import React, { useState, useRef } from "react";
import Accordion from 'react-bootstrap/Accordion';
import swal from 'sweetalert2';

function Pedidos({ pedido_id, cliente, estado, fecha, total, producto, cantidad, telefono, correo }) {

    const verMas = () => {
        swal.fire({
            title: `#${pedido_id} ID pedido`,
            html: `
                    <p><strong>Datos del cliente:</strong></p>
                    <p>${cliente}</p>
                    <p>${correo}</p>
                    <p>${telefono}</p>
                    <p><strong>Productos comprados:</strong></p>
                    <p>${producto}...................x${cantidad}</p>
                    <p><strong>Total:</strong> $${total}</p>
                    <p><strong>Estado actual:</strong></p>
                        <select id="opciones" class="form-select mt-2">
                            <option value="pendiente">Pendiente</option>
                            <option value="enviado">Enviado</option>
                            <option value="entregado">Entregado</option>
                            <option value="cancelado">Cancelado</option>
                        </select>
                    <p class="mt-3"><strong>Fecha:</strong> ${fecha}</p>
                `,
            confirmButtonText: 'Actualizar estado',
            preConfirm: () => {
                const nuevoEstado = document.getElementById('opciones').value;

                fetch(`http://localhost:8080/API/index.php/pedidos-actualizar/${pedido_id}`, {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({ estado: nuevoEstado })
                })
                .then(respuesta => {
                    if (!respuesta.ok) {
                        throw new Error('Error al actualizar el estado del pedido');
                    }

                    return respuesta.json();
                })
                .then(data => {
                    swal.fire({
                        icon: 'success',
                        title: 'Estado actualizado',
                        text: `El estado del pedido #${pedido_id} ha sido actualizado a ${nuevoEstado}.`
                    });
                })
                .catch(error => {
                    swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: error.message
                    });
                });
            }
        });

    }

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
        </>
    );
}

export default Pedidos;
