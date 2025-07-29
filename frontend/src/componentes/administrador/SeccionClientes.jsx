import React, { useEffect, useState } from "react";
import ErrorServidor from "../../errores/ErrorServidor";
import Clientes from "./Clientes";

function SeccionClientes() {
    const [clientes, setClientes] = useState([]);

    const solicitarClientes = async () => {
        try {
            const solicitud = await fetch("http://localhost:8080/API/index.php/usuarios-solicitar");

            if (solicitud.status === 500) {
                throw new ErrorServidor("Ruta desconocida", solicitud.status, solicitud.details);
            }

            const respuesta = await solicitud.json();
            setClientes(respuesta);
            console.log("Clientes obtenidos: ", respuesta);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        solicitarClientes();
    }, []);

    // Agrupar clientes por la primera letra del nombre
    const agruparPorInicial = (lista) => {
        const grupos = {};

        lista.forEach(cliente => {
            const inicial = cliente.nombre.charAt(0).toUpperCase(); // Primera letra
            if (!grupos[inicial]) {
                grupos[inicial] = [];
            }
            grupos[inicial].push(cliente);
        });

        return grupos;
    };

    const gruposClientes = agruparPorInicial(clientes);
    const letrasOrdenadas = Object.keys(gruposClientes).sort(); 

    return (
        <>
            <h1 className="seccionTitulo" id="clientes">Sección de Clientes</h1>

            {clientes.length > 0 ? (
                <div className="contenedor-clientes">
                    {letrasOrdenadas.map(letra => (
                        <div key={letra} className="grupo-clientes">
                            <h2 className="letra-titulo">{letra}</h2>
                            <hr/>
                            {gruposClientes[letra].map((cliente, index) => (
                                <Clientes
                                    key={`${letra}-${index}`}
                                    nombre={cliente.nombre}
                                    email={cliente.correo}
                                    telefono={cliente.telefono}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            ) : (
                <p>No hay clientes disponibles.</p>
            )}
        </>
    );
}

export default SeccionClientes;
