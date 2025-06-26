import React from "react";
import { useNavigate } from 'react-router-dom'

function Inicio () {

    const navegar = useNavigate()

    function navegarA(opcion) {
        navegar(`/${opcion} `)
    }

    return(
        <>

            <div className="contenedor-saludos">
                <h1 className="contenedor-saludos_saludo">¡Hola!</h1>
                <h1 className="contenedor-saludos_saludo" id="saludoAdministrador">ADMINISTRADOR</h1>
            </div>

            <div className="contenedor-opciones">
                <button className="contenedor-opciones_opcion" onClick={() => navegarA('productos')}>PRODUCTOS</button>
                <button className="contenedor-opciones_opcion" onClick={() => navegarA('pedidos')}>PEDIDOS</button>
                <button className="contenedor-opciones_opcion" onClick={() => navegarA('clientes')}>CLIENTES</button>
                <button className="contenedor-opciones_opcion" onClick={() => navegarA('reclamos')}>RECLAMOS Y CONSULTAS</button>
                <button className="contenedor-opciones_opcion" id="botonSalir">Salir</button>
            </div>
        </>
    )
}

export default Inicio;