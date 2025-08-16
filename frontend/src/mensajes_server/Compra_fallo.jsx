import React from "react";

import Personaje_Error from '../imagenes/personaje/personaje_problema.svg';

function Compra_fallo() {
    return(
        <>
        <div>
            <img src={Personaje_Error}/>
            <h2>¡Ups! Hubo un problema.</h2>
        </div>

        <div>
            <p>Parece que el pago no pudo ser procesado.</p>
        </div>
        </>
    )
}

export default Compra_fallo;