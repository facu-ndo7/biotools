import React from "react";
import { useNavigate } from "react-router-dom";

function Producto ({id, imagen, nombre, precio}) {

    const navegar = useNavigate();

    function verMas () {
        let producto = id;
        
        sessionStorage.setItem('productoId', producto);
        navegar('/ver-mas');
    }

    return(
        <>
        <div className="contenedor-producto">
            <img src={imagen} className="contenedor-producto_imagen"/>
            <h3 className="contenedor-producto_informacion">{nombre}</h3>
            <p className="contenedor-producto_informacion">${precio}</p>

            <button className="contenedor-producto_boton" onClick={() => verMas()}>Ver más</button>
        </div>
        </>
    )
}

export default Producto;