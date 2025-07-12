import React from "react";
import { useEffect } from "react";
import { useState } from "react";

import ColoresOpcion from "./ColoresOpcion";

import LogoHeader from '../../imagenes/BIOTOOLS-19.svg'
import LogoMenu from '../../iconos/icono_menuUsuario.png' /* cambiar por uno celeste */
import LogoUsuario from '../../iconos/usuario.png'
import LogoCarrito from '../../iconos/carrito.png'

function VerMas () {

    const producto = sessionStorage.getItem('productoId')
    const [informacion, setInformacion] = useState(null)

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

    return(
        <>
            <header className="cabecera-verMas">
                <img src={LogoMenu} className="cabecera-verMas_menu"/>
                <img src={LogoHeader} className="cabecera-verMas_logo"/>
                <img src={LogoUsuario} className="cabecera-verMas_opcion"/>
                <img src={LogoCarrito} className="cabecera-verMas_opcion"/>
            </header>

            {informacion ? (
                <>
                <div className="verMas-cabeceras">
                    <img 
                    src={`http://localhost:8080/API/controladores/productos/${informacion.imagen}`}
                    className="verMas-cabeceras_imagen"
                    />

                    <p className="verMas-cabeceras_producto">{informacion.producto}</p>
                </div>

                <div className="verMas-informacion">
                    <p className="verMas-informacion_precio">${informacion.precio}</p>

                    <ColoresOpcion/>

                    <button className="verMas-informacion_boton">AGREGAR AL CARRITO</button>
                    <p className="verMas-informacion_plus">Este producto podría llegar a tu domicilio dentro de 7 a 10 días hábiles por Andreani.</p>
                </div>

                <p className="verMas-informacion_descripcion">Descripcion</p>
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