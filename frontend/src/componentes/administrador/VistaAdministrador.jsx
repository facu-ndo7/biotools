import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Inicio from "./Inicio";
import Productos from "./Productos";
import Pedidos from "./Pedidos";
import Clientes from "./Clientes";
import Reclamos from "./Reclamos";
import AgregarProducto from "./AgregarProducto";

import logo from "../../imagenes/BIOTOOLS-22.svg";
import menu from "../../iconos/icono_menu.png";

/**
 @param {string} pathname 
 */

function configurarBackground(pathname) {
    let background = "";
    switch (pathname) {
        case "/pedidos":
            background = "linear-gradient(#FFC281, #FFFFFF)";
            break;
        case "/clientes":
            background = "linear-gradient(90deg, rgba(209, 193, 220, 1) 29%, rgba(163, 179, 204, 1) 80%, rgba(146, 174, 198, 1) 100%, rgba(164, 198, 169, 1) 93%, rgba(115, 200, 190, 1) 100%)";
            break;
        case "/reclamos":
            background = "pink";
            break;
        case "/agregar-productos":
            background = "linear-gradient(#FFFFFF, rgb(130, 223, 212))";
            break;
        default:
            background = "linear-gradient(#73C8BE, #FFFFFF)";
    }

    document.body.style.background = background;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";
}

function Administrador() {
    const location = useLocation();

    useEffect(() => {
        configurarBackground(location.pathname);
    }, [location.pathname]);

    return (
        <>
            <header className="cabecera-administrador">
                <img
                    className="cabecera-administrador_logo"
                    src={logo}
                    alt="Logo Biotools"
                />
                <img
                    id="cabecera-administrador_icono"
                    src={menu}
                    alt="Menú"
                />
            </header>

            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/pedidos" element={<Pedidos />} />
                <Route path="/clientes" element={<Clientes />} />
                <Route path="/reclamos" element={<Reclamos />} />
                <Route path="/agregar-productos" element={<AgregarProducto />} />
            </Routes>
        </>
    );
}

export default Administrador;
