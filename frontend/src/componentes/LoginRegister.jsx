import React, { useRef } from "react";

function LoginRegister () {

    function registrarUsuario ({usuario, correo, telefono, contrasena}) {
        fetch(API, {
            method: "POST",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify({
                "usuario": usuario,
                "correo": correo,
                "telefono": telefono,
                "contrasena": contrasena
            })
        })
    }

    return(
        <>
        <h2>Loggearte:</h2>
        <input type="text" placeholder="Usuario"/>
        <input type="password" placeholder="Contraseña"/>
        <button>Iniciar Sesion</button>

        <h2>Registrarte:</h2>
        <input type="text" placeholder="Usuario"/>
        <input type="email" placeholder="Correo electronico"/>
        <input type="number" placeholder="Telefono"/>
        <input type="password" placeholder="Contraseña"/>
        <button>Entrar</button>
        </>
    )
}

export default LoginRegister;