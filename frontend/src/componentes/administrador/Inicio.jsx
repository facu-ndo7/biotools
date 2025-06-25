import React from "react";
import { useNavigate } from 'react-router-dom'

function Inicio () {

    const navegar = useNavigate()

    function navegarA(opcion) {
        navegar(`/${opcion} `)
    }

    return(
        <>
            <div>
                <h1>¡Hola!</h1>
                <h1>Administrador</h1>
            </div>

            <div>
                <button onClick={() => navegarA('productos')}>Productos</button>
                <button onClick={() => navegarA('pedidos')}>Pedidos</button>
                <button onClick={() => navegarA('clientes')}>Clientes</button>
                <button onClick={() => navegarA('reclamos')}>Reclamos y consultas</button>
            </div>

            <button>Salir</button>
        </>
    )
}

export default Inicio;