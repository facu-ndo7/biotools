import React, { useState, useEffect } from "react";
import Accordion from 'react-bootstrap/Accordion';
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";

function SeccionFactura() {
  const [total, setTotal] = useState(0);
  const [carrito, setCarrito] = useState([]);
  const navegar = useNavigate();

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

    if (!window.MercadoPago || total <= 0) return;

    const mp = new window.MercadoPago ('TEST-8e0a68eb-5b2b-4e3c-9b27-3316f0da2c9a', {locale: 'es-AR'});
    const generadorBricks = mp.bricks();

    document.getElementById('contenedor-pago').innerHTML = "";

    generadorBricks.create('cardPayment', 'contenedor-pago', {
      initialization: {
        amount: total.toFixed(2),
      },
      callbacks: {
        onReady: () => {
          console.log('Brick listo');
        },
        onSubmit: async (data) => {
          console.log('Pago enviado:', data);

          try {
            const solicitud = await fetch('http://localhost:8080/API/index.php/pago-realizar', {
              method: 'POST',
              headers: { 
                'Content-Type': 'application/json', 
                'X-Idempotency-Key': Date.now().toString(), 
              },
              body: JSON.stringify({
                ...data,
                producto_id: carrito[0]?.producto_id,
                cantidad: carrito[0]?.cantidad
              })
            });

            const respuesta = await solicitud.json();
            console.log('Respuesta del servidor: ', respuesta);

            if (respuesta.status === 'approved') {
              Swal.fire({
                icon: 'success',
                title: 'Pago exitoso',
                text: `Tu pago ha sido procesado correctamente. Número de transacción: ${respuesta.id}`
              });
              localStorage.removeItem("carrito");
              setCarrito([]);

              navegar('/');
            } else {
              Swal.fire({
                icon: 'error',
                title: 'Pago fallido',
                text: 'Tu pago no pudo ser procesado. Por favor, intenta de nuevo.'
              });

              throw new Error('Pago no aprobado: ', respuesta.status);
            }

          } catch (error) {
            console.error('Error al enviar el pago:', error);
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'No se pudo procesar el pago. Inténtalo de nuevo más tarde.'
            });
          }
          
        },
        onError: (error) => {
          console.error('Error en el pago:', error);
        }
      }
    })
  }, [total])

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

              <tr>
                <td><strong>TOTAL </strong></td>
                <td>${total.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <h1 className="formulario-titulo">Método de pago</h1>

      <Accordion>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            Pagar con débito o crédito
          </Accordion.Header>
          <Accordion.Body>
            <div id="contenedor-pago"></div>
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
