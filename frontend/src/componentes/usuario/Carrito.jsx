import React from "react";

import LogoCarrito from '../../iconos/carrito.png'

function Carrito ({onClick}) {
    return (
        <>
        <div className="contenedor-contadorProductos">
            <p className="contenedor-contadorProductos_cantidad">0</p>
        </div>

        <img className='cabecera-imagen_icono' src={LogoCarrito} onClick={onClick} style={{cursor: "pointer"}}/>
        </>
    )
}

export default Carrito