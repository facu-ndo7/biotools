import React from "react";
import Eliminar_Carrito from '../../iconos/icono_basurero.png';

function ProductoCarrito({
  producto_id,
  imagen,
  nombre,
  color,
  cantidad,
  precio,
  onCantidadChange,
  onEliminar
}) {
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
        <p className="productoCarrito-contenedorInformacion_descripcion">
          {nombre} - {color}
        </p>
        <p className="cantidad_precio"><span id='cantidad-precio'>{cantidad}x</span> ${precio}</p>
      </div>

      <div className="b">
        <input
          type="number"
          value={cantidad}
          onChange={handleChange}
          min="1"
          className="productoCarrito-contenedorInformacion_cantidad"
        />
        <img
          src={Eliminar_Carrito}
          className="icono_borrar-carrito"
          onClick={onEliminar}
          alt="Eliminar"
        />
      </div>
    </div>
  );
}

export default ProductoCarrito;
