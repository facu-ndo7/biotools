import React from "react";
import swal from "sweetalert2";

import Ojo from '../../iconos/icono_ojo.png';
import Mensaje from '../../iconos/icono_mensaje.png';

function Clientes({nombre, email, telefono}) {

    const verMas = () => {
        swal.fire({
            title: `${nombre}`,
            html: `
                <p>Email: ${email}</p>
                <p>Teléfono: ${telefono}</p>
            `,
            confirmButtonText: 'Cerrar'
        });
    }

    const enviarMensaje = () => {
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}, "_blank"`);
    }

    return (
        <div className="componenteCliente">
            <p className="componenteCliente-preview">{nombre}</p>

            <div className="componenteCliente-iconos">
                <img src={Ojo} onClick={verMas} className="componenteCliente-iconos_icono" id="ojo"/>
                <img src={Mensaje} onClick={enviarMensaje} className="componenteCliente-iconos_icono" id="mensaje"/>
            </div>
        </div>
    );
}

export default Clientes;