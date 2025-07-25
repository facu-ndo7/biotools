import React, {useEffect, useState} from "react";
import ErrorServidor from "../../errores/ErrorServidor";

import Clientes from "./Clientes";

function SeccionClientes () {

    const [clientes, setClientes] = useState([]);

    const solicitarClientes = async () => {
        try {
            const solicitud = await fetch("http://localhost:8080/API/index.php/usuarios-solicitar");

            if (solicitud.status == 500) {
                throw new ErrorServidor("Ruta desconocida", solicitud.status, solicitud.details);
            }

            const respuesta = await solicitud.json();

            setClientes(respuesta);
            console.log("Clientes obtenidos: ", respuesta);
        }
        catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        solicitarClientes();
    }, []);

    return(
        <>
            <h1 className="seccionTitulo">Seccion de clientes</h1>

            {clientes.length > 0 ? (
                <div className="contenedor-clientes">
                <>
                {clientes.map((cliente, index) => (
                    <Clientes 
                        key={index}
                        nombre={cliente.nombre}
                        email={cliente.correo}
                        telefono={cliente.telefono}
                    />
                ))}
                </>
            </div>
            ) : (
                <p>No hay clientes disponibles.</p>
            )}
        </>
    )
}

export default SeccionClientes;