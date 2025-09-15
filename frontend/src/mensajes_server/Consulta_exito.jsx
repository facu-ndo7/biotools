import React from "react";
import { useNavigate } from 'react-router-dom';

import Personaje_palmas from '../imagenes/personaje/persona_palmas.svg';

function Consulta_exito() {
    const navegar = useNavigate();

    return(
        <>
        <div className="contenedor_consultaExito">
            <h1 className="contenedor_consultaExito-titulo">¡Su consulta fue enviada con éxito!</h1>

            <img src={Personaje_palmas} className="contenedor_consultaExito-personaje"/>

            <p className="contenedor_consultaExito-mensaje">Te vamos a estar contactando por Gmail dentro de unos días</p>

            <button onClick={() => navegar('/')} className="contenedor_consultaExito-btn">Volver</button>
        </div>
        </>
    )
}

export default Consulta_exito;