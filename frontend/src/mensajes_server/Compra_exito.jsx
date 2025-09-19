import React, { useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { usePDF } from 'react-to-pdf';

import Personaje_Exito from '../imagenes/personaje/personaje_exito.svg';
import Factura from "../componentes/usuario/Factura";

function Compra_exito() {
    const navegar = useNavigate();

    const { toPDF, targetRef } = usePDF({ filename: 'factura.pdf' });

    return(
        <>
        <div className="contenedor_compraExito">
            <img src={Personaje_Exito} className="contenedor_compraExito-personaje"/>
            <h2 className="contenedor_compraExito-titulo">¡Pago Exitoso!</h2>
            <p className="contenedor_compraExito-subTitulo"><b>Recibirás todos los detalles por email.</b></p>

            <div className="contenedor_compraExito-agradecimiento">
                <p className="contenedor_compraExito-agradecimientoSaludo">¡Gracias por comprar en BIO.TOOLS!</p>
            </div>

            <p className="contenedor_compraExito-mensaje">Tu maletín está en preparación</p>

            <button className="contenedor_compraExito-btn" onClick={() => toPDF()}>Descargar comprobante</button>
            <button className="contenedor_compraExito-btn" onClick={() => navegar('/')}>Volver</button>
        </div>

        <div ref={targetRef} style={{ position: "absolute", left: "-9999px" }}>
            <Factura
             paciente={localStorage.getItem('paciente')}
             monto={localStorage.getItem('monto')}
             dni={localStorage.getItem('dni')}
            />
        </div>

        </>
    )
}

export default Compra_exito;
