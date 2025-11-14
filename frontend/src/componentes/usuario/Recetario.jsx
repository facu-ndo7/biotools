import React from "react";

import biotools from '/imagenes/BIOTOOLS-22.svg';

function Recetario({ paciente, implementacion, productos }) {
  return (
    <>
      <div>
        <h1 className="recetario_titulo">Recomendación</h1>
        <p className="recetario_paciente">Paciente: {paciente}</p>

        <div className="contenedor_herramientasSugeridas">
          <p className="contenedor_herramientasSugeridas-titulo"><b>Herramientas sugeridas</b></p>
          <hr/>
          {productos && productos.length > 0 ? (
            productos.map((p, i) => 
            <>
            <p key={i} className="contenedor_herramientasSugeridas-herramienta">{p}</p>
            <hr/>
            </>
          )

          ) : (
            <p className="contenedor_herramientasSugeridas-herramienta">No seleccionaste productos</p>
          )}
        </div>

        <div className="contenedor_herramientasSugeridas">
          <p className="contenedor_herramientasSugeridas-titulo"><b>Implementación</b></p>
          <p className="contenedor_herramientasSugeridas-herramienta">{implementacion}</p>
        </div>

        <p className="aviso_recetario">Esta imagen es solo una sugerencia y guia de compra para el paciente.</p>

        <div className="contenedor_mensajeRecetario">
          <p className="mensajeRecetario">¡Confia en el proceso!</p>
        </div>
      </div>

      <div className="footer_recetario">
        <div className="footer_recetario--seccion1">
          <p className="informacion--secciones">BIO.TOOLS</p>
          <p className="informacion--secciones">https://www.biotools.store/</p>
        </div>

        <div className="footer_recetario--seccion2">
          <p className="informacion--secciones">Santa Fe 2158, Posadas, Misiones</p>
          <p className="informacion--secciones">+54 9 3765 04-0386</p>
          <p className="informacion--secciones">Instagram: @biotools.misiones</p>
        </div>
      </div>
    </>
  );
}

export default Recetario;
