import React, { useRef } from "react";

function Register () {

    const usuario = useRef()
    const contrasena = useRef()
    const correo = useRef()
    const numero = useRef()

    class ErrorRegistrar extends Error {}

    async function registrarUsuario ({usuario, correo, telefono, contrasena}) {
        try{
            const solicitud = await fetch('http://localhost:8080/API/index.php/registrar', {
                                        method: "POST",
                                        headers:{"Content-Type": "application/json"},
                                        body: JSON.stringify({
                                        "usuario": usuario,
                                        "contrasena": contrasena,
                                        "correo": correo,
                                        "telefono": telefono
                                        })
                                    })
            
            if (!solicitud.ok) {
                throw new ErrorRegistrar('No se ha podido registrar al usuario')
            }

            const respuesta = await solicitud.json()

            if (solicitud.ok && respuesta['token']) {
                localStorage.setItem('token', respuesta['token']);
            } else {
                throw new Error("Error al obtener el token");
            }


        }
        catch(error) {
            console.log(error.stack)
            console.log('Error en el registro: ' + error.message)
        }
    }

    return(
        <>
        <h2>Registrarte:</h2>
        <input type="text" ref={usuario} placeholder="Usuario"/>
        <input type="email" ref={correo} placeholder="Correo electronico"/>
        <input type="number" ref={numero} placeholder="Telefono"/>
        <input type="password" ref={contrasena} placeholder="Contraseña"/>
        <button onClick={() => registrarUsuario(usuario.current.value, correo.current.value, numero.current.value, contrasena.current.value)}>Entrar</button>
        </>
    )
}

export default Register;