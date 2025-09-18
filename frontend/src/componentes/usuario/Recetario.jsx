import React from "react";

function Recetario({ paciente, implementacion, productos }) {
  return (
    <>
      <div className="recetario_cabecera">
        <img
          src="/imagenes/BIOTOOLS-22.svg"
          alt="Logo"
          className="recetario_logo"
          crossOrigin="anonymous"
        />
      </div>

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
            <p>No seleccionaste productos</p>
          )}
        </div>

        <div className="contenedor_herramientasSugeridas">
          <p className="contenedor_herramientasSugeridas-titulo"><b>Implementación</b></p>
          <p className="contenedor_herramientasSugeridas-herramienta">{implementacion}</p>
        </div>
      </div>
    </>
  );
}

export default Recetario;
