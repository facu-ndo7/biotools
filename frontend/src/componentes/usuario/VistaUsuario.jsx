import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Accordion from 'react-bootstrap/Accordion';
import Swal from "sweetalert2";

import SeccionInicio from "./SeccionInicio";
import SeccionVerMas from "./SeccionVerMas";
import SeccionCarrito from "./SeccionCarrito";
import SeccionFactura from "./SeccionFactura";
import SeccionReclamosYConsultas from "./SeccionReclamosYConsultas";
import RecetarioInicio from "./RecetarioInicio";
import RecetarioCreacion from "./RecetarioCreacion";
import RecetarioFinal from "./RecetarioFinal";
import Compra_exito from "../../mensajes_server/Compra_exito";
import Compra_fallo from "../../mensajes_server/Compra_fallo";
import Consulta_exito from "../../mensajes_server/Consulta_exito";
import CompraEfectivo_exito from "../../mensajes_server/CompraEfectivo_exito";

import LogoMenu from '../../iconos/icono_menuUsuario.png';
import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg';
import LogoUsuario from '../../iconos/usuario.svg';
import BiotoolsFooter from '../../imagenes/biotools_logo_blanco.png';
import Carrito from "./Carrito";

import Instagram from '../../iconos/logo_instagram.png';
import Whatsapp from '../../iconos/logo_whatsapp.png';
import Facebook from '../../iconos/logo_facebook.png';
import Personaje_duda from '../../imagenes/personaje/personaje_duda.svg';

function Usuario() {
  const ubicacion = useLocation();
  const navegar = useNavigate();

  function desplegarMenu() {
    Swal.fire({
      toast: true,
      position: 'top-start',
      showCloseButton: false,
      showConfirmButton: false,
      html: `
        <p id="menu-inicio" class="swal2-styled">Productos</p>
        <p id="menu-carrito" class="swal2-styled">Carrito</p>
        <p id="menu-recetario" class="swal2-styled">Recetario</p>
      `,
      didOpen: () => {
        const cerrarMenuYNavegar = (ruta) => {
          Swal.close();
          navegar(ruta);
        };
    
        document.getElementById('menu-inicio').addEventListener('click', () => cerrarMenuYNavegar('/'));
        document.getElementById('menu-carrito').addEventListener('click', () => cerrarMenuYNavegar('/carrito'));
        document.getElementById('menu-recetario').addEventListener('click', () => cerrarMenuYNavegar('/recetario'));
    
        const cerrarToast = (e) => {
          const popup = Swal.getPopup();
          if (popup && !popup.contains(e.target)) {
            Swal.close();
            document.removeEventListener('mousedown', cerrarToast);
          }
        };
        document.addEventListener('mousedown', cerrarToast);
      }
    });
  }

  function menuUsuario() {
    if (!localStorage.getItem('usuario')) {
      Swal.fire({
        toast: true,
        position: 'top-end',
        showCloseButton: false,
        showConfirmButton: false,
        html: `
          <p id="menu-usuario" class="swal2-styled">Iniciar sesión</p>
        `,
        didOpen: () => {
          const cerrarMenuYNavegar = (ruta) => {
            Swal.close();
            navegar(ruta);
          };
    
          document.getElementById('menu-usuario').addEventListener('click', () => cerrarMenuYNavegar('/login'));
    
          const cerrarToast = (e) => {
            const popup = Swal.getPopup();
            if (popup && !popup.contains(e.target)) {
              Swal.close();
              document.removeEventListener('mousedown', cerrarToast);
            }
          };
          document.addEventListener('mousedown', cerrarToast);
        }
      });
    } else {
      Swal.fire({
        toast: true,
        position: 'top-end',
        showCloseButton: false,
        showConfirmButton: false,
        html: `
          <p>¡Hola, ${localStorage.getItem('usuario')}!</p>
          <p id="menu-usuario" class="swal2-styled">Cerrar sesión</p>
        `,
        didOpen: () => {
          const cerrarMenuYNavegar = (ruta) => {
            Swal.close();
            navegar(ruta);
          };
    
          document.getElementById('menu-usuario').addEventListener('click', function () {
            localStorage.removeItem('usuario');
            localStorage.removeItem('carrito');
            cerrarMenuYNavegar('/login');
          })
    
          const cerrarToast = (e) => {
            const popup = Swal.getPopup();
            if (popup && !popup.contains(e.target)) {
              Swal.close();
              document.removeEventListener('mousedown', cerrarToast);
            }
          };
          document.addEventListener('mousedown', cerrarToast);
        }
      });
    }
  }

  return (
    <>
      <header className='cabecera'>
        {ubicacion.pathname === '/' ? (
          <>
            <img className='cabecera-imagen_logo' src={BiotoolsHeader} alt="Logo Biotools" />
            <img className='cabecera-imagen_icono' src={LogoUsuario} alt="Icono Usuario" style={{cursor: "pointer"}} onClick={() => menuUsuario()}/>
          </>
        ) : (
          <>
            <img className="verMas-imagen_menu" src={LogoMenu} alt="Icono Menú" onClick={desplegarMenu} style={{cursor: 'pointer'}} />
            <img className='verMas-imagen_logo' src={BiotoolsHeader} alt="Logo Biotools" onClick={() => navegar('/')} />
            <img className='verMas-imagen_icono' src={LogoUsuario} alt="Icono Usuario"  style={{cursor: "pointer"}} onClick={() => menuUsuario()}/>
            <Carrito className={"contenedor-contadorProductos_cantidad-carrito"} seccion={'inicio'} onClick={() => navegar('/carrito')} />
          </>
        )}
      </header>

      <Routes>
        <Route path="" element={<SeccionInicio />} />
        <Route path="ver-mas/:id" element={<SeccionVerMas />} />
        <Route path="carrito" element={<SeccionCarrito />} />
        <Route path="factura" element={<SeccionFactura />} />
        <Route path='recetario' element={<RecetarioInicio />}/>
        <Route path='recetario/crear' element={<RecetarioCreacion/>}/>
        <Route path='recetario/crear/finalizar' element={<RecetarioFinal/>}/>
        <Route path="mensaje" element={<Compra_exito/>}/>
        <Route path="mensajeE" element={<Compra_fallo/>}/>
        <Route path="mensaje-efectivo" element={<CompraEfectivo_exito/>}/>
        <Route path="consultas" element={<SeccionReclamosYConsultas/>}/>
        <Route path="consulta-mensaje" element={<Consulta_exito/>}/>
      </Routes>


      {(ubicacion.pathname === '/' || ubicacion.pathname === '/ver-mas') && (
        <>
        <div className="contenedor_personaje">
          <Accordion className="contenedor_quienes-somos">
            <Accordion.Item eventKey="0" className="quienes_somos">
              <Accordion.Header className="contenedor_quienes-somosTitulo">Quiénes somos</Accordion.Header>
              <Accordion.Body>
                En <b>Bio.Tools</b>, nuestra misión es simple: ofrecer herramientas terapéuticas confiables. Nos enorgullece ser los primeros en Misiones en traer soluciones seguras y de calidad para profesionales y familias. Creemos que el bienestar comienza con la confianza en cada herramienta que usas.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1" className="quienes_somos">
              <Accordion.Header className="contenedor_quienes-somosTitulo">Preguntas frecuentes</Accordion.Header>
              <Accordion.Body>
                ⬤ <b>¿Cómo puedo comprar?</b> <br/>
                Podés realizar tu compra directamente en nuestra tienda online. Simplemente agregá los productos al carrito y seguí los pasos para finalizar tu pedido.
                  <br/>
                  <br/>
                ⬤ <b>¿Cuáles son los métodos de pago?</b> <br/>
                  Aceptamos pagos en efectivo. Para coordinar el pago, seleccioná la opción de pago por WhatsApp al finalizar tu compra.
                  <br/>
                  <br/>
                ⬤ <b>¿Hacen envíos? </b> <br/>
                  Sí, realizamos envíos a todo el país. Despachamos los paquetes los días miércoles y viernes. La entrega suele tardar entre 7 y 10 días hábiles en llegar a destino.
                  <br/>
                  <br/>
                ⬤ <b>¿Qué hago si tengo una consulta?</b> <br/> 
                  Para cualquier duda, podés contactarnos a través de nuestro formulario en el sitio web o enviándonos un correo a bio.tools.misiones@gmail.com
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>

          <img src={Personaje_duda} className="personaje_duda"/>
        </div>
        </>
      )}

      <footer className='footer' id='contacto'>
        <img className='cabecera-imagen_logoFooter' src={BiotoolsFooter} alt="Logo Biotools Footer" />

        <a href="https://wa.me/5493764420808" target="_blank" rel="noopener noreferrer">
          <img src={Whatsapp} className="redes_sociales" />
        </a>

        <a href="https://www.instagram.com/biomimetica.posadas/" target="_blank" rel="noopener noreferrer">
          <img src={Instagram} className="redes_sociales" alt="Instagram" />
        </a>

        <a href="https://www.facebook.com/biomimeticaok" target="_blank" rel="noopener noreferrer">
          <img src={Facebook} className="redes_sociales" id="facebook"/>
        </a>
      </footer>
    </>
  );
}

export default Usuario;
