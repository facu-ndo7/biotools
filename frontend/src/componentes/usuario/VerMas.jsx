import React, { useRef } from "react";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom'

import ColoresOpcion from "./ColoresOpcion";

function VerMas () {

    const productoCantidad = useRef()

    const producto = sessionStorage.getItem('productoId')
    const [informacion, setInformacion] = useState(null)
    const [cantidad, setCantidad] = useState(1)
    const navegar = useNavigate();

    async function productoVer () {
        try {
            const solicitud = await fetch ('http://localhost:8080/API/index.php/selector', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({
                    'producto': producto
                })
            })

            if (!solicitud.ok) {
                throw new Error('Error en la solicitud')
            }

            const respuesta = await solicitud.json()

            setInformacion(respuesta)
        }
        catch (error) {
            console.error(error.message)
            console.error(error.type)
        }
    }

    useEffect(() => {
        productoVer()
    }, [])

    function realizarPedido(usuario_id, producto_id, cantidad, color) {

        fetch('http://localhost:8080/API/index.php/pedidos', {
            method: 'POST',
            headers: {'Content-type':'application/json'},
            body: JSON.stringify({
                'usuario': usuario_id,
                'producto': producto_id,
                'cantidad': cantidad,
                'color': color
            })
        })
        .then (solicitud => {
            if (!solicitud.ok) throw new Error('Error en la solicitud');

            navegar('/');
        })
        .catch (error => {
            console.log(error.message);
            console.log(error.type);
        })
    }

    return(
        <>
            {informacion ? (
                <>
                <div className="verMas-cabeceras">
                    <img 
                    src={`http://localhost:8080/API/controladores/productos/${informacion.imagen}`}
                    className="verMas-cabeceras_imagen"
                    />

                    <p className="verMas-cabeceras_producto">
                        {informacion.producto}
                    </p>

                </div>

                <div className="verMas-informacion">
                    <p className="verMas-informacion_precio">
                        ${informacion.precio}
                    </p>

                    <input 
                    className="verMas-informacion_cantidad" 
                    type="number"
                    value={cantidad}
                    onChange={(e) => setCantidad(Number(e.target.value))}
                    ref={productoCantidad}
                    />

                    <ColoresOpcion/>

                    <button className="verMas-informacion_boton">
                        AGREGAR AL CARRITO
                    </button>

                    <p className="verMas-informacion_plus">
                        Este producto podría llegar a tu domicilio dentro de 7 a 10 días hábiles por Andreani.
                    </p>

                </div>

                <p className="verMas-informacion_descripcion">
                    Descripcion
                </p>

                <div className="contenedor-verMas_descripcion">
                    <p>{informacion.descripcion}</p>
                </div>
                </>
            ) : (
                <p>Cargando informacion...</p>
            )}
        </>
    )
}

export default VerMas;