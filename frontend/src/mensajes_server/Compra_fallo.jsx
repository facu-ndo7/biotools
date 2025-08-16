import React from "react";
import {useNavigate} from 'react-router-dom';

import Personaje_Error from '../imagenes/personaje/personaje_problema.svg';

function Compra_fallo() {

    const navegar = useNavigate();

    return(
        <>
        <div className="contenedor_encabezadoProblema">
            <img src={Personaje_Error} className="contenedor_encabezadoProblema-personaje"/>
            <h2 className="contenedor_encabezadoProblema-titulo">¡Ups! Hubo un problema.</h2>
        </div>

        <div className="contenedor_descripcionProblema">
            <p className="contenedor_descripcionProblema-descripcion">Parece que el pago no pudo ser procesado.</p>
        </div>

        <p className="problema_mensaje">No te preocupes, <b>no se ha realizado ningún cargo a tu cuenta.</b></p>

        <div className="contenedor_opcionesProblema">
            <button className="contenedor_opcionesProblema-btn" onClick={() => navegar("/factura")}>Intentar de nuevo</button>
            <button className="contenedor_opcionesProblema-btn" onClick={() => navegar("/consultas")}>Contactar a soporte</button>
        </div>
        </>
    )
}

export default Compra_fallo;