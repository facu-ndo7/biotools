import React, { useState, useEffect, useRef } from "react";
import Accordion from 'react-bootstrap/Accordion';
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";

function SeccionFactura() {

  const nombre = useRef();
  const apellido = useRef();
  const dni = useRef();
  const correo = useRef();
  const telefono = useRef();
  const pais = useRef();
  const provincia = useRef();
  const ciudad = useRef();
  const direccion = useRef();
  const cp = useRef();
  const notas = useRef();

  const [total, setTotal] = useState(0);
  const [carrito, setCarrito] = useState([]);
  const navegar = useNavigate();

  useEffect(() => {
    const carritoLS = JSON.parse(localStorage.getItem("carrito")) || [];
    setCarrito(carritoLS);
    const totalConEnvio = parseFloat(localStorage.getItem("totalConEnvio")) || 0;
    setTotal(totalConEnvio);
  }, []);

  useEffect(() => {
  if (!window.MercadoPago || total <= 0) return;

  const mp = new window.MercadoPago('APP_USR-b2c2c55a-c17d-4125-995b-5922b530681b', { locale: 'es-AR' });
  const generadorBricks = mp.bricks();

  document.getElementById('contenedor-pago').innerHTML = "";

  let brickController;

  (async () => {
    brickController = await generadorBricks.create('cardPayment', 'contenedor-pago', {
      initialization: { amount: total.toFixed(2) },
      callbacks: {
        onReady: () => console.log('Brick listo'),
        onSubmit: async (data) => {
          try {
            const solicitud = await fetch('http://192.168.1.7/biotools/API/index.php/pago-realizar', {
              method: 'POST',
              headers: { 
                'Content-Type': 'application/json', 
                'X-Idempotency-Key': Date.now().toString(), 
              },
              body: JSON.stringify({
                ...data,
                carrito: carrito.map(item => ({
                  producto_id: item.producto_id,
                  cantidad: item.cantidad,
                  color: item.color,
                  nombre: item.nombre,
                  precio: item.precio
                })),
                datosCliente: {
                  nombre: nombre.current.value,
                  apellido: apellido.current.value,
                  dni: dni.current.value,
                  correo: correo.current.value,
                  telefono: telefono.current.value,
                  pais: pais.current.value,
                  provincia: provincia.current.value,
                  ciudad: ciudad.current.value,
                  direccion: direccion.current.value,
                  cp: cp.current.value,
                  notas: notas.current.value,
                  formaPago: 'tarjeta'
                }
              })
            });

            const respuesta = await solicitud.json();
            console.log('Respuesta del servidor: ', respuesta);

            brickController.unmount();

            if (respuesta.status === 'approved') {
              localStorage.removeItem("carrito");
              localStorage.removeItem("costoEnvio");
              localStorage.removeItem("totalConEnvio");
              setCarrito([]);
              navegar('/mensaje');
            } else {
              navegar('/mensajeE');
              throw new Error('Pago no aprobado: ', respuesta.status);
            }

          } catch (error) {
            console.error('Error al enviar el pago:', error);
            brickController?.unmount();
          }
        },
        onError: (error) => {
          console.error('Error en el pago:', error);
          brickController?.unmount();
        }
      }
    });
  })();
  return () => {
    if (brickController) {
      brickController.unmount();
    }
  };

  }, [total, carrito, navegar]);


  const handleTransferencia = async () => {
  try {
    const solicitud = await fetch('http://192.168.1.7/biotools/API/index.php/pago-realizar', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'X-Idempotency-Key': Date.now().toString(), 
      },
      body: JSON.stringify({
        carrito: carrito.map(item => ({
          producto_id: item.producto_id,
          cantidad: item.cantidad,
          color: item.color,
          nombre: item.nombre,
          precio: item.precio
        })),
        datosCliente: {
          nombre: nombre.current.value,
          apellido: apellido.current.value,
          dni: dni.current.value,
          correo: correo.current.value,
          telefono: telefono.current.value,
          pais: pais.current.value,
          provincia: provincia.current.value,
          ciudad: ciudad.current.value,
          direccion: direccion.current.value,
          cp: cp.current.value,
          notas: notas.current.value,
          formaPago: 'transferencia'
        }
      })
    });

    const respuesta = await solicitud.json();
    console.log('Respuesta transferencia: ', respuesta);

    if (respuesta.status === 'ok') {
      localStorage.removeItem("carrito");
      localStorage.removeItem("costoEnvio");
      localStorage.removeItem("totalConEnvio");
      setCarrito([]);
      navegar('/mensaje');
    } else {
      navegar('/mensajeE');
    }

  } catch (error) {
    console.error('Error transferencia:', error);
    navegar('/mensajeE');
  }

  };

  const handleEfectivo = async () => {
  try {
    const solicitud = await fetch('http://192.168.1.7/biotools/API/index.php/pago-realizar', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'X-Idempotency-Key': Date.now().toString(), 
      },
      body: JSON.stringify({
        carrito: carrito.map(item => ({
          producto_id: item.producto_id,
          cantidad: item.cantidad,
          color: item.color,
          nombre: item.nombre,
          precio: item.precio
        })),
        datosCliente: {
          nombre: nombre.current.value,
          apellido: apellido.current.value,
          dni: dni.current.value,
          correo: correo.current.value,
          telefono: telefono.current.value,
          pais: pais.current.value,
          provincia: provincia.current.value,
          ciudad: ciudad.current.value,
          direccion: direccion.current.value,
          cp: cp.current.value,
          notas: notas.current.value,
          formaPago: 'efectivo'
        }
      })
    });

    const respuesta = await solicitud.json();
    console.log('Respuesta efectivo: ', respuesta);

    if (respuesta.status === 'ok') {
      localStorage.removeItem("carrito");
      localStorage.removeItem("costoEnvio");
      localStorage.removeItem("totalConEnvio");
      setCarrito([]);
      navegar('/mensaje-efectivo');
    } else {
      navegar('/mensajeE');
    }

  } catch (error) {
    console.error('Error efectivo:', error);
    navegar('/mensajeE');
  }

  };

  return (
    <>
      <div className="formulario">
        <h1 className="formulario-titulo">Formulario de compra</h1>
        <hr />

        <div className="formulario-datos">
        <label className="formulario-info">Nombre</label>
        <input className="formulario-input" type="text" ref={nombre}/>

        <label className="formulario-info">Apellido</label>
        <input className="formulario-input" type="text" ref={apellido} />

        <label className="formulario-info">Número de DNI</label>
        <input className="formulario-input" type="text" ref={dni}/>

        <label className="formulario-info">Correo electronico</label>
        <input className="formulario-input" type="text"ref={correo} />

        <label className="formulario-info">Teléfono</label>
        <input className="formulario-input" type="text" ref={telefono}/>

        <label className="formulario-info">País</label>
        <input className="formulario-input" type="text" ref={pais}/>

        <label className="formulario-info">Provincia</label>
        <input className="formulario-input" type="text" ref={provincia}/>

        <label className="formulario-info">Ciudad</label>
        <input className="formulario-input" type="text" ref={ciudad} />

        <label className="formulario-info">Dirección</label>
        <input className="formulario-input" type="text" ref={direccion}/>

        <label className="formulario-info">Código postal</label>
        <input className="formulario-input" type="text" ref={cp}/>

        <label className="formulario-info">Notas del pedido (opcional)</label>
        <textarea className="formulario-info" ref={notas}></textarea>
        </div>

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
            <p>Realizá tu pago a la siguiente billetera virtual.</p>
            <p>Titular: <b>Maria Griselda Acosta</b></p>
            <p>CVU: <b>0000139300000011568625</b></p>
            <p>Alias: <b>bio.tools.misiones</b></p>

            <p>El pedido no será procesado hasta que se haya recibido el importe en nuestra cuenta.</p>

            <p>Envía una captura del comprobante y el número de pedido a mi WhatsApp.</p>
            <p>+54 376 504-0386</p>

            <button className="boton_finalizarCompra" onClick={handleTransferencia}>Realizar pedido</button>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2">
          <Accordion.Header>Pagar en efectivo</Accordion.Header>
          <Accordion.Body>
            <p className="aclaracionEfectivo">
              Eligiendo pago en efectivo, recordá que el retiro es únicamente en el local. (Santa Fe 2158)
            </p>

            <button className="boton_finalizarCompra" onClick={handleEfectivo}>Realizar pedido</button>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </>
  );
}

export default SeccionFactura;
