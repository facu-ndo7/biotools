import React, { useRef } from "react";

//solucionar

function Register () {

    class ErrorRegistrar extends Error {}

    async function registrarUsuario (usuario, correo, telefono, contrasena) {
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
                throw new ErrorRegistrar('No se han enviado las credenciales')

            } else {
                const respuesta = await solicitud.json()
                console.log('Este es tu token: ' + respuesta['token'])
            }
        }
        catch(error) {
            console.error(error.message)
            console.error(error.name)
        }
    }

    const usuario = useRef()
    const contrasena = useRef()
    const correo = useRef()
    const numero = useRef()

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