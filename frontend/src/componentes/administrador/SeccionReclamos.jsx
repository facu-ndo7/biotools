import React, { useEffect } from "react";

import Reclamos from "./Reclamos";

import solicitarReclamos from "../../servicios/solicitarReclamos";

function SeccionReclamos () {

    useEffect(() => {
        async function cargarReclamos () {
            const reclamos = await solicitarReclamos();

            console.log(reclamos);
        }
    }, []);

    return(
        <>
            <h1 className="seccionTitulo" id="RYC">RECLAMOS Y CONSULTAS</h1>

            <div>
                <div>
                    <p>Asuntos</p>
                    <p>Fecha</p>
                    <p>Estado</p>
                </div>
                <hr/>

                <Reclamos asunto={"culo"} fecha={"13/09/12"} estado={"pendiente"}/>
            </div>
        </>
    )
}

export default SeccionReclamos;