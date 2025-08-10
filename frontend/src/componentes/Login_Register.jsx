import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import Swal from "sweetalert2";

export function Register() {
    

    const navegar = useNavigate();
    
    const usuario = useRef();
    const contrasena = useRef();
    const contrasena_confirmar = useRef();
    const correo = useRef();
    const telefono = useRef();
    const reCAPTCHA = useRef();

    const crearCuenta = async () => {
        const tokenCAPTCHA = reCAPTCHA.current.getValue();

        if (!tokenCAPTCHA) {
            Swal.fire({
                icon: 'error',
                title: 'Por favor, complete el CAPTCHA'
            });

            return;
        }

        if (
            !usuario.current.value.trim() ||
            !contrasena.current.value.trim() ||
            !correo.current.value.trim()
        ) {
            Swal.fire({
                icon: 'error',
                title: 'Por favor, completá todos los campos'
            });

            return;
        }

        if (contrasena.current.value.trim() !== contrasena_confirmar.current.value.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Las contraseñas no coinciden'
            })

            return;
        }

        try {
            const peticion = await fetch('http://localhost:8080/API/index.php/usuarios-registrar', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    usuario: usuario.current.value,
                    contrasena: contrasena.current.value,
                    correo: correo.current.value,
                    telefono: telefono.current.value,
                    tokenCAPTCHA: tokenCAPTCHA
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
        <div className="contenedor_login">
            <h1 className="contenedor_login-titulo">CREAR CUENTA</h1>
            <label className="contenedor_login-label">Nombre y apellido</label>
            <input type="text" className="contenedor_login-input" ref={usuario} />
            <label className="contenedor_login-label">Email</label>
            <input type="text" className="contenedor_login-input" ref={correo} />
            <label className="contenedor_login-label">Teléfono (opcional)</label>
            <input type="text" className="contenedor_login-input" ref={telefono} />
            <label className="contenedor_login-label">Contraseña</label>
            <input type="text" className="contenedor_login-input" ref={contrasena} />
            <label className="contenedor_login-label">Confirmar contraseña</label>
            <input type="text" className="contenedor_login-input" ref={contrasena_confirmar} />

            <ReCAPTCHA
                sitekey="6LcqZKArAAAAAGb5NDY0_m8mn_ExrSAWP8aI2jtN"
                ref={reCAPTCHA}
            />

            <button onClick={crearCuenta} className="contenedor_login-btn">Crear cuenta</button>

            <p className="contenedor_login-opcionCrearCuenta" id="pregunta-cuenta">¿Ya tenés una cuenta? <span className="contenedor_login-opcionCrearCuenta" id="crear-cuenta" onClick={() => navegar('/login')}>Iniciá sesión</span></p>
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

            if (respuesta.autenticacion && respuesta.rol === 'administrador') {
                navegar('/administrador/');
                return;
            }

            if (respuesta.autenticacion) {
                localStorage.setItem('usuario', usuario.current.value);
                navegar('/');
            }else{
                Swal.fire({
                    icon: 'error',
                    title: 'Usuario no encontrado'
                })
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
            <input type="password" className="contenedor_login-input" ref={contrasena} id='login-contrasena'/>

            <p className="contenedor_login-opcionContraseña">¿Olvidaste tu contraseña?</p>

            <button className="contenedor_login-btn" onClick={verificar_usuario}>INICIAR SESIÓN</button>

            <p className="contenedor_login-opcionCrearCuenta" id="pregunta-cuenta">¿No tenés cuenta aún? <span className="contenedor_login-opcionCrearCuenta" id="crear-cuenta" onClick={() => navegar('/registro')}>Crear cuenta</span></p>
        </div>
        </>
    )
}