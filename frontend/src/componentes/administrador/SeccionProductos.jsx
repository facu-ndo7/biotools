import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductoAdministrador from "./ProductoAdministrador.jsx";
import { solicitarProductos } from "../../servicios/solicitarProducto.jsx";

function SeccionProductos() {
  const navegar = useNavigate();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const data = await solicitarProductos();
        if (data) setProductos(data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  return (
    <>
      <h1 className="seccionTitulo">PRODUCTOS</h1>

      {cargando ? (
        <p>Cargando productos...</p>
      ) : productos.length > 0 ? (
        productos.map((producto) => (
          <ProductoAdministrador
            key={producto.id}
            imagen={`http://localhost:8080/API/controladores/productos/entradas/${producto.imagen}`}
            id={producto.id}
            cantidad={producto.stock}
          />
        ))
      ) : (
        <p>No hay productos disponibles.</p>
      )}

      <button
        onClick={() => navegar("/administrador/agregar-productos")}
        className="boton_agregar"
      >
        +
      </button>
    </>
  );
}

export default SeccionProductos;
