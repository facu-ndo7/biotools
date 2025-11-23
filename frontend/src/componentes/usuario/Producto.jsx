import React from "react";
import { useNavigate } from "react-router-dom";

import GotaBiotools from '../../iconos/simbolo_de_biotools-26.png';

function Producto ({id, imagen, nombre, precio, profesion, clasificacion}) {

    const navegar = useNavigate();

    function verMas () {
        navegar(`/ver-mas/${id}?profesion=${profesion}`);
        window.location.reload();
    }

    return(
        <>
        <div className="contenedor-producto">
            <img src={GotaBiotools} id="gotaBiotools"/>
            <img src={imagen} className="contenedor-producto_imagen"/>
            <h3 className="contenedor-producto_informacion">{nombre}</h3>
            <p className="contenedor-producto_informacion">
              {new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(precio)}
            </p>

            <button className="contenedor-producto_boton" onClick={() => verMas()}>Ver más</button>
        </div>
        </>
    )
}

export default Producto;