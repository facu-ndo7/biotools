import React from "react";
import { useNavigate } from 'react-router-dom';

import Personaje_Exito from '../imagenes/personaje/personaje_exito.svg';

function Compra_exito() {
    const navegar = useNavigate();

    return(
        <>
        <div className="contenedor_compraExito">
            <img src={Personaje_Exito} className="contenedor_compraExito-personaje"/>
            <h2 className="contenedor_compraExito-titulo">¡Pago Exitoso!</h2>
            <p className="contenedor_compraExito-subTitulo"><b>Recibiras todos los detalles por email.</b></p>

            <div className="contenedor_compraExito-agradecimiento">
                <p className="contenedor_compraExito-agradecimientoSaludo">¡Gracias por comprar en BIO.TOOLS!</p>
            </div>

            <p className="contenedor_compraExito-mensaje">Tu maletín está en preparación</p>

            <button className="contenedor_compraExito-btn">Descargar comprobante</button>
            <button className="contenedor_compraExito-btn" onClick={() => navegar('/')}>Volver</button>
        </div>
        </>
    )
}

export default Compra_exito;