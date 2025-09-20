import React, { useRef } from "react";
import { useNavigate } from 'react-router-dom';

function SeccionReclamosYConsultas() {
    const usuario = localStorage.getItem('usuario');

    const correo = useRef();
    const asunto = useRef();
    const descripcion = useRef();

    const navegar = useNavigate();

    async function enviarReclamo(nombre, correo, asunto, descripcion) {
        try {
            const peticion = await fetch('http://192.168.1.15/biotools/API/index.php/reclamos-ingresar', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    "nombre": nombre,
                    "gmail": correo,
                    "asunto": asunto,
                    "descripcion": descripcion
                })
            })

            if (!peticion.ok) throw new Error("Error al procesar la solicitud");

            const respuesta = await peticion.json();

            if (respuesta.estado) {
                navegar('/consulta-mensaje');
            } else {
                console.log("Reclamo no registrado");
            }

        }catch (error) {
            console.error(error);
        }
    }

    return(
        <>
        <div className="contenedor_seccionReclamos">
            <h2 className="seccionReclamos-titulo">Consultas</h2>
            <div className="y"></div>
            <p className="contenedor_seccionReclamos-usuario">{usuario}</p>
            <input placeholder="Gmail" type="email" className="contenedor_seccionReclamos-input" ref={correo}/>
            <input placeholder="Asunto" type="text" className="contenedor_seccionReclamos-input" ref={asunto}/>
            <textarea placeholder="Descripcion" className="contenedor_seccionReclamos-input" id="reclamo" ref={descripcion}></textarea>
        </div>
        <button className="contenedor_seccionReclamos-btn" onClick={() => enviarReclamo(usuario, correo.current.value, asunto.current.value, descripcion.current.value)}>Enviar</button>
        </>
    )
}

export default SeccionReclamosYConsultas;