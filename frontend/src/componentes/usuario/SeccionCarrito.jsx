import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductoCarrito from "./ProductoCarrito";

function SeccionCarrito() {
  const [pedidos, setPedidos] = useState([]);
  const navegar = useNavigate();

  useEffect(() => {
    const carrito = localStorage.getItem("carrito");
    if (carrito) {
      setPedidos(JSON.parse(carrito));
    }
  }, []);

  const actualizarCantidad = (index, nuevaCantidad) => {
    const nuevosPedidos = [...pedidos];
    nuevosPedidos[index].cantidad = nuevaCantidad;
    setPedidos(nuevosPedidos);
    localStorage.setItem("carrito", JSON.stringify(nuevosPedidos));
  };


  const finalizarCompra = async() => {
    try {
      const peticion = await fetch('http://localhost:8080/API/index.php/usuario-autenticar', {
        method: 'GET',
        credentials: 'include'
      })

      if (!peticion.ok) throw new Error('Error al solicitar token');

      const respuesta = await peticion.json();

      if (respuesta.token) {
        navegar('/factura')
      } else {
        navegar('/registro')
      }
    }
    catch (error) {
      console.error(error)
    } 
  }

  return (
    <>
      <h1>Carrito de compras</h1>

      {pedidos.length > 0 ? (
        pedidos.map((producto, index) => (
          <ProductoCarrito
            key={index}
            imagen={`http://localhost:8080/API/controladores/productos/entradas/${producto.imagen}`}
            nombre={producto.nombre || producto.producto}
            color={producto.color}
            cantidad={producto.cantidad}
            precio={producto.precio}
            onCantidadChange={(nuevaCantidad) => actualizarCantidad(index, nuevaCantidad)}
          />
        ))
      ) : (
        <p>No hay productos en el carrito.</p>
      )}

      <button onClick={finalizarCompra}>Finalizar compra</button>
    </>
  );
}

export default SeccionCarrito;
