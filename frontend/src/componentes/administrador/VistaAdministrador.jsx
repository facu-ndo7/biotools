import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import SeccionInicio from "./SeccionInicio";
import SeccionProductos from "./SeccionProductos";
import SeccionPedidos from "./SeccionPedidos";
import SeccionClientes from "./SeccionClientes";
import SeccionReclamos from "./SeccionReclamos";
import AgregarProducto from "./AgregarProducto";

import NotificacionPedidos from "./NotificacionPedidos";
import logo from "../../imagenes/BIOTOOLS-22.svg";
import logoAzul from "../../imagenes/BIOTOOLS-20.svg";
import logoMenu from "../../iconos/icono_menu.png";
import logoMenuAzul from "../../iconos/icono_menuUsuario.png";

const fondosPorRuta = {
  "/pedidos": "linear-gradient(#FFC281, #FFFFFF)",
  "/clientes":
    "linear-gradient(90deg, rgba(209, 193, 220, 1) 29%, rgba(163, 179, 204, 1) 80%, rgba(146, 174, 198, 1) 100%, rgba(164, 198, 169, 1) 93%, rgba(115, 200, 190, 1) 100%)",
  "/reclamos": "pink",
  "/agregar-productos": "linear-gradient(#FFFFFF, rgb(130, 223, 212))",
  default: "linear-gradient(#73C8BE, #FFFFFF)",
};

function configurarBackground(pathname) {
  const fondo = fondosPorRuta[pathname] || fondosPorRuta.default;
  Object.assign(document.body.style, {
    background: fondo,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
  });
}

function Administrador() {
  const location = useLocation();
  const navegar = useNavigate();

  const [pedidosInformacion, setPedidosInformacion] = useState([]);

  async function solicitarPedidos() {
    try {
      const solicitud = await fetch("http://localhost:8080/API/index.php/pedidos");

      if (!solicitud.ok) throw new Error("Error al procesar la solicitud");

      const pedidos = await solicitud.json();

      setPedidosInformacion(pedidos);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    configurarBackground(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    solicitarPedidos();
  }, []);

  function desplegarMenu() {
    Swal.fire({
  toast: true,
  position: 'top-end',
  showCloseButton: false,
  showConfirmButton: false,
  backdrop: false, // No pone un fondo oscuro
  html: `
    <p id="menu-inicio" class="swal2-styled">Inicio</p>
    <p id="menu-productos" class="swal2-styled">Productos</p>
    <p id="menu-pedidos" class="swal2-styled">Pedidos</p>
    <p id="menu-clientes" class="swal2-styled">Clientes</p>
    <p id="menu-reclamos" class="swal2-styled">Reclamos y consultas</p>
  `,
  didOpen: () => {
    const cerrarMenuYNavegar = (ruta) => {
      Swal.close();
      navegar(ruta);
    };

    document.getElementById('menu-inicio').addEventListener('click', () => cerrarMenuYNavegar('/'));
    document.getElementById('menu-productos').addEventListener('click', () => cerrarMenuYNavegar('/productos'));
    document.getElementById('menu-pedidos').addEventListener('click', () => cerrarMenuYNavegar('/pedidos'));
    document.getElementById('menu-clientes').addEventListener('click', () => cerrarMenuYNavegar('/clientes'));
    document.getElementById('menu-reclamos').addEventListener('click', () => cerrarMenuYNavegar('/reclamos'));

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

  return (
    <>
      <header className="cabecera-administrador">
        <img
          className="cabecera-administrador_logo"
          src={logo}
          alt="Logo Biotools"
        />
        {location.pathname === "/" ? (
          <NotificacionPedidos
            cantidad_pedidos={pedidosInformacion.length}
            claseAnimacion="animacion-deslizar"
          />
        ) : (
          <img
            src={logoMenu}
            id="cabecera-administrador_menu"
            onClick={desplegarMenu}
          />
        )}
        {location.pathname === "/agregar-productos" && (
          <>
          <img
            src={logoAzul}
            className="cabecera-administrador_logo"
            onClick={() => navegar("/")}
          />

          <img
            src={logoMenuAzul}
            id="cabecera-administrador_menu"
            onClick={desplegarMenu}
          />
          </>
        )}
      </header>

      <Routes>
        <Route path="/" element={<SeccionInicio />} />
        <Route path="/productos" element={<SeccionProductos />} />
        <Route path="/pedidos" element={<SeccionPedidos />} />
        <Route path="/clientes" element={<SeccionClientes />} />
        <Route path="/reclamos" element={<SeccionReclamos />} />
        <Route path="/agregar-productos" element={<AgregarProducto />} />
      </Routes>
    </>
  );
}


export default Administrador;