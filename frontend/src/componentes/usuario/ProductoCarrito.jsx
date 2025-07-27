import React from "react";

function ProductoCarrito({ imagen, nombre, color, cantidad, precio, onCantidadChange }) {
  const handleChange = (e) => {
    const nuevaCantidad = parseInt(e.target.value);
    if (!isNaN(nuevaCantidad) && nuevaCantidad > 0) {
      onCantidadChange(nuevaCantidad);
    }
  };

  return (
    <div className="producto-carrito">
      <div className="productoCarrito-contenedorImagen">
        <img src={imagen} alt={nombre} className="productoCarrito-contenedorImagen_imagen" />
      </div>

      <div className="productoCarrito-contenedorInformacion">
        <p className="productoCarrito-contenedorInformacion_descripcion">{nombre} - {color}</p>

        <input type="number" value={cantidad} onChange={handleChange} min="1" className="productoCarrito-contenedorInformacion_cantidad" />

        <p>{cantidad}x ${precio}</p>
      </div>
    </div>
  );
}

export default ProductoCarrito;
