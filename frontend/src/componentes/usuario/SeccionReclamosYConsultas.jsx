import React from "react";

function SeccionReclamosYConsultas() {
    const usuario = localStorage.getItem('usuario');

    return(
        <>
        <h2>Consultas</h2>
        <hr/>
        <p>{usuario}</p>
        <input/>
        <input/>
        <input/>
        <button>Enviar</button>
        </>
    )
}

export default SeccionReclamosYConsultas;