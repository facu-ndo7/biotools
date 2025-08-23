import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductoCarrito from "./ProductoCarrito";

import Carrito_vacio from '../../iconos/icono_carritoVacio.png';

import Envios from "./Envios";

function SeccionCarrito() {
  const [pedidos, setPedidos] = useState([]);
  const navegar = useNavigate();
  const [envio, setEnvio] = useState(null);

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

  const eliminarProducto = (id) => {
    const nuevosPedidos = pedidos.filter(producto => producto.producto_id !== id);
    setPedidos(nuevosPedidos);
    localStorage.setItem("carrito", JSON.stringify(nuevosPedidos));
  };

  const finalizarCompra = async () => {
    try {
      const peticion = await fetch('http://localhost:8080/API/index.php/usuario-autenticar', {
        method: 'GET',
        credentials: 'include'
      });

      if (!peticion.ok) throw new Error('Error al solicitar token');

      const respuesta = await peticion.json();

      if (respuesta.token) {
        navegar('/factura');
      } else {
        navegar('/login');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const total = pedidos.reduce((suma, producto) => suma + producto.precio * producto.cantidad, 0);

  return (
    <>
      <h1 className="seccion_carrito-titulo">MALETÍN DE COMPRAS</h1>

      <div className="a"></div>

      {pedidos.length > 0 ? (
        pedidos.map((producto, index) => (
          <ProductoCarrito
            key={index}
            producto_id={producto.producto_id}
            imagen={`http://localhost:8080/API/controladores/productos/entradas/${producto.imagen}`}
            nombre={producto.nombre || producto.producto}
            color={producto.color}
            cantidad={producto.cantidad}
            precio={producto.precio}
            onCantidadChange={(nuevaCantidad) => actualizarCantidad(index, nuevaCantidad)}
            onEliminar={() => eliminarProducto(producto.producto_id)} 
          />
        ))
      ) : (
        <div className="contenedor_carritoVacio">
          <img src={Carrito_vacio} className="contenedor_carritoVacio-icono" />
          <p className="contenedor_carritoVacio-mensaje">El carrito de compras está vacío.</p>
        </div>
      )}

      <div className="envios">
      <h2>Envío</h2>
      <label>Provincia</label>
      <input/>

      <label>Ciudad</label>
      <input />

      <label>Código postal</label>
      <input />

      <button>Continuar</button>
    </div>

      <div className="contenedor_carrito-total">
        <p className="carrito_total">Total</p>
        <div className="contenedor-carrito_total-suma">
          <p className="carrito_total-suma">${total.toFixed(2)}</p>
        </div>
      </div>

      {total.toFixed(2) > 0 ? (
        <button onClick={finalizarCompra} className="boton_finalizarCompra">Sellar maletín y pagar</button>
      ) : (
        <button disabled style={{backgroundColor: 'rgba(147, 147, 147, 1)'}} className="boton_finalizarCompra">Sellar maletín y pagar</button>
      )}
    </>
  );
}

export default SeccionCarrito;
