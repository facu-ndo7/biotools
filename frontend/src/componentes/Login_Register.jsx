import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export function Register() {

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

            if (respuesta.estado === 'loggeado con exito') {
                navegar('/login')
            }else {
                console.error('usuario no loggeado')
            }

        } catch (error) {
            console.error(error);
        }
    }

    return(
        <>
        <div className="contenedor_register">
            <h1>REGISTRARSE</h1>
            <input type="text" placeholder="Nombre" ref={usuario} />
            <input type="text" placeholder="Contraseña" ref={contrasena} />
            <input type="text" placeholder="Correo" ref={correo} />
            <input type="text" placeholder="Telefono" ref={telefono} />

            <button onClick={crearCuenta}>Crear cuenta</button>
        </div>
        </>
    )
}

export function Login() {
    const navegar = useNavigate();

    const usuario = useRef();
    const contrasena = useRef();

    const verificar_usuario = async () => {
        try {
            const peticion = await fetch('http://localhost:8080/API/index.php/usuarios-verificar', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    'usuario': usuario.current.value,
                    'contrasena': contrasena.current.value
                })
            });

            if (!peticion.ok) throw Error('Error al realizar la petición');

            const respuesta = await peticion.json();

            if (respuesta.autenticacion) {
                navegar('/');
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error al iniciar sesión',
                    text: 'Usuario o contraseña no encontrados'
                });
            }
        } catch (error) {
            console.error(error);
            console.error(error.message);
        };
    };

    return(
        <>
        <div className="contenedor_login">
            <h1 className="contenedor_login-titulo">INICIAR SESIÓN</h1>

            <label className="contenedor_login-label">Usuario</label>
            <input type="text" className="contenedor_login-input" ref={usuario}/>

            <label className="contenedor_login-label">Contraseña</label>
            <input type="password" className="contenedor_login-input" ref={contrasena} />

            <p className="contenedor_login-opcionContraseña">¿Olvidaste tu contraseña?</p>

            <button className="contenedor_login-btn" onClick={verificar_usuario}>INICIAR SESIÓN</button>

            <p className="contenedor_login-opcionCrearCuenta" id="pregunta-cuenta">¿No tenés cuenta aún? <span className="contenedor_login-opcionCrearCuenta" id="crear-cuenta" onClick={() => navegar('/registro')}>Crear cuenta</span></p>
        </div>
        </>
    )
}