import React, { useEffect, useState } from "react";
import Pedidos from "./Pedidos";

function SeccionPedidos () {
    const [pedidosInformacion, setPedidosInformacion] = useState([]);

    async function solicitarPedidos () {
        try {
            const solicitud = await fetch("http://localhost:8080/API/index.php/pedidos-solicitar");

            if (!solicitud.ok) throw new Error('Error al procesar la solicitud');

            const pedidos = await solicitud.json();

            setPedidosInformacion(pedidos);
            console.log(pedidos);

        } catch (error) {
            console.error(error.message);
        }
    };

    useEffect(() => {
        solicitarPedidos();
    }, []);

    return (
        <>
            <div>
                <h1 className="seccionTitulo" id="pedidos">PEDIDOS</h1>
            </div>

            {pedidosInformacion.length > 0 ? (
                pedidosInformacion.map((pedido) => (
                    <Pedidos
                        key={pedido.id}
                        pedido_id={pedido.id}
                        cliente={pedido.usuario}
                        estado={pedido.estado}
                        fecha={pedido.fecha}
                        producto={pedido.producto}
                        cantidad={pedido.cantidad}
                        telefono={pedido.telefono}
                        correo={pedido.correo}
                        total={pedido.total}
                    />
                ))
            ) : (
                <p>No hay pedidos para mostrar</p>
            )}
        </>
    );
}

export default SeccionPedidos;
