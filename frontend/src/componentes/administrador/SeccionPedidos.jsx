import React, { useEffect, useState } from "react";
import Pedidos from "./Pedidos";
import solicitarPedidos from "../../servicios/solicitarPedidos";

function SeccionPedidos () {
    const [pedidosInformacion, setPedidosInformacion] = useState([]);

    useEffect(() => {
        async function cargarPedidos() {
            const pedidos = await solicitarPedidos();
            if (pedidos) setPedidosInformacion(pedidos);
        }
        cargarPedidos();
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
