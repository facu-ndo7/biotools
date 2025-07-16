import React from "react";

function ProductoAdministrador ({imagen}) {
    return(
        <>
        <div className="contenedor-productoAdministrador">
            <img src={imagen} className="contenedor-productoAdministrador_imagen"/>
        </div>
        </>
    )
}

export default ProductoAdministrador;