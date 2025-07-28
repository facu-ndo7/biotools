import React, { useState, useEffect } from "react";
import Accordion from 'react-bootstrap/Accordion';

function SeccionFactura() {
  const [total, setTotal] = useState(0);
  const [contenedorMercado, setContenedorMercado] = useState(false);
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    const carritoLS = JSON.parse(localStorage.getItem("carrito")) || [];
    setCarrito(carritoLS);
  }, []);

  useEffect(() => {
    const totalCalculado = carrito.reduce((total, item) => {
      return total + parseFloat(item.precio) * item.cantidad;
    }, 0);
    setTotal(totalCalculado);
  }, [carrito]);

  useEffect(() => {
    if (contenedorMercado) {
      const mp = new window.MercadoPago('TEST-8e0a68eb-5b2b-4e3c-9b27-3316f0da2c9a', { locale: 'es-AR' });

      mp.bricks().create('cardPayment', 'card_payment_container', {
        initialization: {
          amount: total,
        },
        callbacks: {
          onReady: () => console.log("Brick listo"),
          onSubmit: (cardFormData) => {
            console.log(cardFormData);
          },
          onError: (error) => console.error(error),
        },
      });
    }
  }, [contenedorMercado]);

  return (
    <>
      <div className="formulario">
        <h1 className="formulario-titulo">Datos de facturación</h1>
        <hr />

        <label className="formulario-info">Teléfono</label>
        <input className="formulario-input" type="text" />

        <label className="formulario-info">País</label>
        <input className="formulario-input" type="text" />

        <label className="formulario-info">Provincia</label>
        <input className="formulario-input" type="text" />

        <label className="formulario-info">Ciudad</label>
        <input className="formulario-input" type="text" />

        <label className="formulario-info">Dirección</label>
        <input className="formulario-input" type="text" />

        <label className="formulario-info">Código postal</label>
        <input className="formulario-input" type="text" />

        <label className="formulario-info">Notas del pedido (opcional)</label>
        <textarea rows="4" cols="37"></textarea>

        <div>
          <h1 className="formulario-titulo">Tu orden</h1>

          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {carrito.length === 0 ? (
                <tr>
                  <td colSpan="2">No hay productos en el carrito</td>
                </tr>
              ) : (
                carrito.map((item, index) => (
                  <tr key={index}>
                    <td>{item.nombre} - {item.color}</td>
                    <td>${(parseFloat(item.precio) * item.cantidad).toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <p><strong>Total: </strong>${total.toFixed(2)}</p>
        </div>
      </div>

      <Accordion>
        <Accordion.Item eventKey="0">
          <Accordion.Header onClick={() => setContenedorMercado(!contenedorMercado)}>
            Pagar con débito o crédito
          </Accordion.Header>
          <Accordion.Body>
            <div id="card_payment_container"></div>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1">
          <Accordion.Header>Pagar con transferencia</Accordion.Header>
          <Accordion.Body>
            <p>Realizá tu pago a la siguiente cuenta bancaria</p>
            <p>Banco o billetera</p>
            <p>Titular: xxxxxxx</p>
            <p>CBU: xxxxxxx</p>
            <p>Alias: xxxxxxx</p>

            <p>Una vez realizado el pago, usá el número de pedido como referencia de pago. El pedido no será procesado hasta que se haya recibido el importe en nuestra cuenta.</p>

            <p>Envía una captura del comprobante y el número de pedido a mi WhatsApp.</p>

            <p>+54 3764 000000</p>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2">
          <Accordion.Header>Pagar en efectivo</Accordion.Header>
          <Accordion.Body>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </>
  );
}

export default SeccionFactura;
