import React from "react";

function Factura(paciente, monto, dni) {
  const fecha = new Date().toLocaleString();

  return (
    <>
      <div>
        <h1>Comprobante de pago</h1>
        <p>{fecha}</p>
      </div>

      <div>
        <h2>${monto}</h2>

        <p>De: <b>{paciente}</b></p>
        <p>DNI: <b>{dni}</b></p>

        <p>Para: <b>Maria Griselda Acosta</b></p>
        <p>CVU: <b>0000139300000011568625</b></p>
      </div>
    </>
  );
}

export default Factura;
