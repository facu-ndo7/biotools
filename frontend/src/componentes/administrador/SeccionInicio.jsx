import React from "react";
import { useNavigate } from "react-router-dom";

function SeccionInicio() {
  const navegar = useNavigate();

  const opciones = [
    { texto: "PRODUCTOS", ruta: "productos" },
    { texto: "PEDIDOS", ruta: "pedidos" },
    { texto: "CLIENTES", ruta: "clientes" },
    { texto: "RECLAMOS Y CONSULTAS", ruta: "reclamos" },
  ];

  const navegarA = (ruta) => {
    navegar(`${ruta}`);
  };

  return (
    <>
      <div className="contenedor-saludos">
        <h1 className="contenedor-saludos_saludo">¡Hola!</h1>
        <h1 className="contenedor-saludos_saludo" id="saludoAdministrador">
          ADMINISTRADOR
        </h1>
      </div>

      <div className="contenedor-opciones">
        {opciones.map((opcion, index) => (
          <button
            key={index}
            className="contenedor-opciones_opcion"
            onClick={() => navegarA(opcion.ruta)}
          >
            {opcion.texto}
          </button>
        ))}

        <button className="contenedor-opciones_opcion" id="botonSalir" onClick={() => navegarA('/registro')}>
          Salir
        </button>
      </div>
    </>
  );
}

export default SeccionInicio;
