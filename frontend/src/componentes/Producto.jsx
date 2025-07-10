import React from "react";

function Producto ({imagen, nombre, precio}) {
    return(
        <>
        <div className="contenedor-producto">
            <img src={imagen} className="contenedor-producto_imagen"/>
            <h3 className="contenedor-producto_informacion">{nombre}</h3>
            <p className="contenedor-producto_informacion">${precio}</p>

            <button className="contenedor-producto_boton">Ver más</button>
        </div>
        </>
    )
}

export default Producto;