import React from "react";

function Producto ({nombre_producto, precio_producto}) {
    return(
        <>
        <div className="contenedor-productos">
            {/* <img className="contenedor-productos_imagen"/> */}
            <h3 className="contenedor-productos_nombre">{nombre_producto}</h3>
            <p className="contenedor-productos_precio">${precio_producto}</p>
            <button className="contenedor-productos_botonVerMas">Ver más</button>
        </div>
        </>
    )
}

export default Producto;