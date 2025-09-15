import React from "react";

function NotificacionPedidos({ cantidad_pedidos, claseAnimacion = "" }) {
  return (
    <>
      <div className={`contenedor-notificacion ${claseAnimacion}`}>
        <p className="contenedor-notificacion_p">¡Pedidos pendientes!</p>
      </div>

      <div className="contenedor-notificacion_cantidad">
        <p className="contenedor-notificacion_cantidad_p">{cantidad_pedidos}</p>
      </div>
    </>
  );
}

export default NotificacionPedidos;
