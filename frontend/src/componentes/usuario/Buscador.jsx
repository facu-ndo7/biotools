import React from "react";

import lupa from '../../iconos/buscador.png';

function Buscador () {
    return(
        <>
            <div className="contenedor-buscador">
                <button className="contenedor-buscador_boton">FILTRAR</button>
                <input className="contenedor-buscador_busqueda"/>
                <img src={lupa} className="contenedor-buscador_lupa"/>
            </div>
        </>
    )
}

export default Buscador;