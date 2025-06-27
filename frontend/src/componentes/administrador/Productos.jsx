import React from "react";

import agregar from '../../iconos/icono_agregar.png'

function Productos () {
    return(
        <>
            <h1 className="productos">PRODUCTOS</h1>

            <img className="iconoagregar" src={agregar}/>
        </>
    )
}

export default Productos