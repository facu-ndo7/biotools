import React, { useEffect } from "react";
import { Routes, Route, useLocation } from 'react-router-dom';

import Inicio from "./Inicio";
import Productos from "./Productos";
import Pedidos from "./Pedidos";
import Clientes from "./Clientes";
import Reclamos from "./Reclamos";
import AgregarProducto from "./AgregarProducto";

import logo from '../../imagenes/BIOTOOLS-22.svg'
import menu from '../../iconos/icono_menu.png'

function Administrador () {
    const ubicacionActual = useLocation();

    //arreglar colores
    useEffect(() => {
        switch (ubicacionActual.pathname) {
            case '/pedidos':
                document.body.style.background = '#FFC281';
                document.body.style.backgroundSize = 'cover';
                document.body.style.backgroundRepeat = 'no-repeat';
                document.body.style.backgroundAttachment = 'fixed';
                break;
            case '/clientes':
                document.body.style.background = 'linear-gradient(90deg,rgba(209, 193, 220, 1) 29%, rgba(163, 179, 204, 1) 80%, rgba(146, 174, 198, 1) 100%, rgba(164, 198, 169, 1) 93%, rgba(115, 200, 190, 1) 100%);';
                document.body.style.backgroundSize = 'cover';
                document.body.style.backgroundRepeat = 'no-repeat';
                document.body.style.backgroundAttachment = 'fixed';
                break;
            case '/reclamos':
                document.body.style.background = 'pink';
                document.body.style.backgroundSize = 'cover';
                document.body.style.backgroundRepeat = 'no-repeat';
                document.body.style.backgroundAttachment = 'fixed';
                break;
            case '/agregar-productos':
                document.body.style.background = 'linear-gradient(#FFFFFF,rgb(130, 223, 212))';
                document.body.style.backgroundSize = 'cover';
                document.body.style.backgroundRepeat = 'no-repeat';
                document.body.style.backgroundAttachment = 'fixed';
                break;
            default:
                document.body.style.background = 'linear-gradient( #73C8BE, #FFFFFF)';
                document.body.style.backgroundSize = 'cover';
                document.body.style.backgroundRepeat = 'no-repeat';
                document.body.style.backgroundAttachment = 'fixed';
        }
    }, [ubicacionActual.pathname]);

    return (
        <>
        <header className="cabecera-administrador">
            <img className="cabecera-administrador_logo" src={logo}/>
            <img id="cabecera-administrador_icono" src={menu} />
        </header>


        <Routes>
            <Route path='/' element={<Inicio />} />
            <Route path='/productos' element={<Productos />} />
            <Route path='/pedidos' element={<Pedidos />} />
            <Route path='/clientes' element={<Clientes />} />
            <Route path='/reclamos' element={<Reclamos />} />
            <Route path='/agregar-productos' element={<AgregarProducto />} />
        </Routes>
        </>
    );
}

export default Administrador;
