import React, { useRef } from "react";

function LoginRegister () {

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
                                        "correo": correo,
                                        "telefono": telefono,
                                        "contrasena": contrasena
                                        })
                                    })
            
            if (!solicitud.ok) {
                throw new ErrorRegistrar('No se ha podido registrar al usuario')
            }

            const respuesta = await solicitud.json()
            return respuesta
        }
        catch(error) {
            console.log(error.stack)
        }
    }

    return(
        <>
        <h2>Loggearte:</h2>
        <input type="text" ref={usuario} placeholder="Usuario"/>
        <input type="password" ref={contrasena} placeholder="Contraseña"/>
        <button>Iniciar Sesion</button>

        <h2>Registrarte:</h2>
        <input type="text" ref={usuario} placeholder="Usuario"/>
        <input type="email" ref={correo} placeholder="Correo electronico"/>
        <input type="number" ref={numero} placeholder="Telefono"/>
        <input type="password" ref={contrasena} placeholder="Contraseña"/>
        <button onClick={() => registrarUsuario(usuario, correo, numero, contrasena)}>Entrar</button>
        </>
    )
}

export default LoginRegister;