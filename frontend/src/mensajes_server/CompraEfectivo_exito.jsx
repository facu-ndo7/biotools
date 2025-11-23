import React from "react";
import { useNavigate } from 'react-router-dom';

import Personaje_Exito from '../imagenes/personaje/personaje_exito.svg';
import Logo_ubicacion from '../iconos/ubicacion.png';

function CompraEfectivo_exito() {
    const navegar = useNavigate();

    return(
        <>
        <div className="contenedor_compraExito">
            <img src={Personaje_Exito} className="contenedor_compraExito-personaje"/>
            <h2 className="contenedor_compraExito-titulo" id="mensajeEfectivo-titulo">¡Te esperamos en el local para retirar tu pedido!</h2>

            <div className="contenedor_compraExito-agradecimiento" id="mensajeEfectivo-agradecimiento">
                <img src={Logo_ubicacion} className="logo_ubicacion"/>
                <p className="contenedor_compraExito-agradecimientoSaludo" id="mensajeEfectivo-agradecimientoTitulo">Santa Fe 2158</p>
                <p id="mensajeEfectivo-agradecimientoUbi">Posadas, Misiones</p>
            </div>
            <button className="contenedor_compraExito-btn" id="contenedor_compraExitoEfectivo-btn" onClick={() => navegar('/')}>Volver</button>
        </div>
        </>
    )
}

export default CompraEfectivo_exito;