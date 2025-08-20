import React, { useEffect, useState } from "react";
import Reclamos from "./Reclamos";
import solicitarReclamos from "../../servicios/solicitarReclamos";

function SeccionReclamos () {
    const [reclamos, setReclamos] = useState([]);

    useEffect(() => {
        async function cargarReclamos () {
            const datos = await solicitarReclamos();
            if (datos) setReclamos(datos);
        }

        cargarReclamos();
    }, []);

    return (
        <>
            <h1 className="seccionTitulo" id="RYC">RECLAMOS Y CONSULTAS</h1>

            <div>
                <div>
                    <p>Asuntos</p>
                    <p>Fecha</p>
                    <p>Estado</p>
                </div>
                <hr/>

                {reclamos.length === 0 ? (
                    <p>No hay reclamos pendientes</p>
                ) : (
                    reclamos.map((r, index) => (
                        <Reclamos
                            key={index}
                            asunto={r.asunto}
                            fecha={r.fecha}
                            estado={r.estado}
                        />
                    ))
                )}
            </div>
        </>
    );
}

export default SeccionReclamos;
