import React from "react";
import { useNavigate } from 'react-router-dom';

function Menu () {

    const navegar = useNavigate();

    return(
        <>
        <div>
            <p onClick={() => navegar('/')}>Inicio</p>
            <p onClick={() => navegar('/productos')}>Productos</p>
            <p onClick={() => navegar('/pedidos')}>Pedidos</p>
            <p onClick={() => navegar('/clientes')}>Clientes</p>
            <p onClick={() => navegar('/reclamos')}>Reclamos y consultas</p>
        </div>
        </>
    )
}

export default Menu;