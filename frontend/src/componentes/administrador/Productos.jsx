import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Producto from "../Producto.jsx";
import { solicitarProductos } from "../../servicios/solicitarProducto.jsx";

function Productos() {
    const navegar = useNavigate();
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        async function cargarProductos() {
            const data = await solicitarProductos();
            if (data) setProductos(data);
        }
        cargarProductos();
    }, []);

    return (
        <>
            <h1 className="productos">PRODUCTOS</h1>

            {productos.length > 0 ? (
                productos.map((producto) => (
                    <Producto
                        key={producto.id}
                        imagen={`http://localhost:8080/API/controladores/productos/${producto.imagen}`}
                    />
                ))
            ) : (
                <p>Cargando productos...</p>
            )}

            <button
                onClick={() => navegar("/agregar-productos")}
                className="boton_agregar"
            >
                +
            </button>
        </>
    );
}

export default Productos;
