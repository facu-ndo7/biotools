import React from "react";

function Producto ({imagen}) {
    return(
        <>
        <div className="contenedor-producto">
            <img src={imagen} className="contenedor-producto_imagen"/>
        </div>
        </>
    )
}

export default Producto;