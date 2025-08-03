import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

    const navegar = useNavigate();
    
    const usuario = useRef();
    const contrasena = useRef();
    const correo = useRef();
    const telefono = useRef();

    const crearCuenta = async () => {
        try {
            const peticion = await fetch('http://localhost:8080/API/index.php/usuarios-registrar', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    usuario: usuario.current.value,
                    contrasena: contrasena.current.value,
                    correo: correo.current.value,
                    telefono: telefono.current.value
                })
            })

            if (!peticion.ok) throw new Error('Error en la petición')

            const respuesta = await peticion.json();

            if (respuesta.estado === 'loggeado con exito' && respuesta.rol === 'user') {
                navegar('/')
            }else if (respuesta.estado === 'loggeado con exito' && respuesta.rol === 'admin') {
                navegar('/administrador')
            }else {
                console.error('usuario no loggeado')
            }

        } catch (error) {
            console.error(error);
        }
    }

    return(
        <>
        <div>
            <input type="text" placeholder="Nombre" ref={usuario} />
            <input type="text" placeholder="Contraseña" ref={contrasena} />
            <input type="text" placeholder="Correo" ref={correo} />
            <input type="text" placeholder="Telefono" ref={telefono} />

            <button onClick={crearCuenta}>Crear cuenta</button>
        </div>
        </>
    )
}

export default Register;