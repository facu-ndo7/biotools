import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductoCarrito from "./ProductoCarrito";
import Carrito_vacio from '../../iconos/icono_carritoVacio.png';
import calcular_envio from "../../servicios/calcular_envio";

function SeccionCarrito() {
  const [pedidos, setPedidos] = useState([]);
  const [costoEnvio, setCostoEnvio] = useState(null);
  const [errorEnvio, setErrorEnvio] = useState(null);
  const [opcionEnvio, setOpcionEnvio] = useState(""); // 👈 nueva variable para saber qué eligió
  const navegar = useNavigate();
  const codigo_postal = useRef();

  useEffect(() => {
    const carrito = localStorage.getItem("carrito");
    if (carrito) {
      setPedidos(JSON.parse(carrito));
    }

    const envioGuardado = localStorage.getItem("costoEnvio");
    if (envioGuardado) {
      setCostoEnvio(parseFloat(envioGuardado));
    }

    const opcionGuardada = localStorage.getItem("opcionEnvio");
    if (opcionGuardada) {
      setOpcionEnvio(opcionGuardada);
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

  const manejarEnvio = async () => {
    try {
      const resultado = await calcular_envio(codigo_postal.current.value);
      setCostoEnvio(resultado.precio);
      setErrorEnvio(null);
      localStorage.setItem("costoEnvio", resultado.precio);
    } catch (error) {
      setCostoEnvio(null);
      setErrorEnvio("No se encontró costo de envío para ese código postal.");
      localStorage.removeItem("costoEnvio");
    }
  };

  const manejarSeleccionEnvio = (opcion) => {
    setOpcionEnvio(opcion);
    localStorage.setItem("opcionEnvio", opcion);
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

  const totalConEnvio = opcionEnvio === "sucursal" && costoEnvio 
    ? total + costoEnvio 
    : total;

  useEffect(() => {
    localStorage.setItem("totalConEnvio", totalConEnvio);
  }, [totalConEnvio]);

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
        <h2 className="envios_titulo">Envío</h2>
        <label className="envios_info">Provincia</label>
        <input ref={codigo_postal}  className="envios_info-input"/>
        <label className="envios_info">Localidad</label>
        <input ref={codigo_postal}  className="envios_info-input"/>
        <label className="envios_info">Código postal</label>
        <input ref={codigo_postal}  className="envios_info-input"/>
        <button onClick={manejarEnvio} className="envios_btn">Continuar</button>
        {costoEnvio && (
          <div className="contenedor_cotizacion">
            <p className="contenedor_cotizacion-opcion">
              Envío a sucursal: ${costoEnvio}
            </p>

            <input 
                type="checkbox" 
                checked={opcionEnvio === "sucursal"} 
                className="contenedor_cotizacion-input"
                onChange={() => manejarSeleccionEnvio("sucursal")} 
              />
              
            <br />
            <br />
            <p className="contenedor_cotizacion-opcion">
              Retiro en tienda
            </p>
            <input 
                type="checkbox" 
                checked={opcionEnvio === "tienda"}
                className="contenedor_cotizacion-input" 
                onChange={() => manejarSeleccionEnvio("tienda")} 
              />

            <p id="ubicacion_biotools">Santa Fe 2158, Posadas, Misiones</p>
          </div>
        )}
        {errorEnvio && <p className="envio_error">{errorEnvio}</p>}
      </div>

      <div className="contenedor_carrito-total">
        <p className="carrito_total">Total</p>
        <div className="contenedor-carrito_total-suma">
          <p className="carrito_total-suma">${totalConEnvio.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
      </div>

      {totalConEnvio > 0 ? (
        <button onClick={finalizarCompra} className="boton_finalizarCompra">
          Sellar maletín y pagar
        </button>
      ) : (
        <button disabled style={{ backgroundColor: 'rgba(147, 147, 147, 1)' }} className="boton_finalizarCompra">
          Sellar maletín y pagar
        </button>
      )}
    </>
  );
}

export default SeccionCarrito;
