import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Accordion from 'react-bootstrap/Accordion';
import Swal from "sweetalert2";

import SeccionInicio from "./SeccionInicio";
import SeccionVerMas from "./SeccionVerMas";
import SeccionCarrito from "./SeccionCarrito";
import SeccionFactura from "./SeccionFactura";
import SeccionReclamosYConsultas from "./SeccionReclamosYConsultas";
import Compra_exito from "../../mensajes_server/Compra_exito";
import Compra_fallo from "../../mensajes_server/Compra_fallo";
import Consulta_exito from "../../mensajes_server/Consulta_exito";

import LogoMenu from '../../iconos/icono_menuUsuario.png';
import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg';
import LogoUsuario from '../../iconos/usuario.svg';
import BiotoolsFooter from '../../imagenes/BIOTOOLS-22.svg';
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
        <p id="menu-inicio" class="swal2-styled">Inicio</p>
        <p id="menu-carrito" class="swal2-styled">Carrito</p>
      `,
      didOpen: () => {
        const cerrarMenuYNavegar = (ruta) => {
          Swal.close();
          navegar(ruta);
        };
    
        document.getElementById('menu-inicio').addEventListener('click', () => cerrarMenuYNavegar('/'));
        document.getElementById('menu-carrito').addEventListener('click', () => cerrarMenuYNavegar('/carrito'));
    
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
            <Carrito className={"contenedor-contadorProductos_cantidad-carrito"} onClick={() => navegar('/carrito')} />
          </>
        )}
      </header>

      <Routes>
        <Route path="" element={<SeccionInicio />} />
        <Route path="ver-mas/:id" element={<SeccionVerMas />} />
        <Route path="carrito" element={<SeccionCarrito />} />
        <Route path="factura" element={<SeccionFactura />} />
        <Route path="mensaje" element={<Compra_exito/>}/>
        <Route path="mensajeE" element={<Compra_fallo/>}/>
        <Route path="consultas" element={<SeccionReclamosYConsultas/>}/>
        <Route path="consulta-mensaje" element={<Consulta_exito/>}/>
      </Routes>


      {(ubicacion.pathname === '/' || ubicacion.pathname === '/ver-mas') && (
        <>
        <div className="contenedor_personaje">
          <img src={Personaje_duda} className="personaje_duda"/>

          <Accordion>
            <Accordion.Item eventKey="0">
              <Accordion.Header>Quiénes somos</Accordion.Header>
              <Accordion.Body>AAAAA</Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>Preguntas frecuentes</Accordion.Header>
              <Accordion.Body>AAAAA</Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>
        </>
      )}

      <footer className='footer' id='contacto'>
        <img className='cabecera-imagen_logoFooter' src={BiotoolsFooter} alt="Logo Biotools Footer" />

        <img src={Whatsapp} className="redes_sociales"/>
        <img src={Instagram} className="redes_sociales"/>
        <img src={Facebook} className="redes_sociales"/>
      </footer>
    </>
  );
}

export default Usuario;
