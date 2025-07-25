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

    return (
        <div className="componenteCliente">
            <p className="componenteCliente-preview">{nombre}</p>

            <div className="componenteCliente-iconos">
                <img src={Ojo} onClick={verMas} className="componenteCliente-iconos_icono"/>
                <img src={Mensaje} className="componenteCliente-iconos_icono"/>
            </div>
        </div>
    );
}

export default Clientes;