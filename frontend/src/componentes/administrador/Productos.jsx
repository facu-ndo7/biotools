import React from "react";
import { useNavigate } from 'react-router-dom'


function Productos () {
    const navegar = useNavigate()

    return(
        <>
            <h1 className="productos">PRODUCTOS</h1>
            <button onClick={() => navegar('/agregar-productos')} className="boton_agregar">+</button>
        </>
    )
}

export default Productos