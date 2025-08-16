import React from "react";

import Personaje_Exito from '../imagenes/personaje/personaje_exito.svg';

function Compra_exito() {
    return(
        <>
        <div>
            <img src={Personaje_Exito}/>
            <h2>¡Pago Exitoso!</h2>
            <p>Recibiras todos los detalles por email.</p>
        </div>
        </>
    )
}

export default Compra_exito;