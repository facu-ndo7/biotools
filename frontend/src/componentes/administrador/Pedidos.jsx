import React, { useState, useEffect } from "react";
import Pedido from "./Pedido";

function Pedidos () {

    const [pedidos, setPedidos] = useState([]);

    async function solicitarPedidos () {
        try {
            const respuesta = await fetch('http://localhost:8080/API/index.php/pedidos');

            if (!respuesta.ok) {
                console.error('Error en la solicitud');
                return null;
            }

            const data = await respuesta.json();
            setPedidos(data);
        } catch (error) {
            console.error('Error: ', error);
            return null;
        }
    }

    useEffect(() => {
        solicitarPedidos();
    }, []);

    return (
        <>
            <div>
                <h1>PEDIDOS</h1>
            </div>

            {pedidos.length > 0 ? (
                pedidos.map((pedido) => (
                    <Pedido key={pedido.id} />
                ))
            ) : (
                <p>Cargando pedidos...</p>
            )}
        </>
    );
}

export default Pedidos;
