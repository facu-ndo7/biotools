import React, { useEffect } from "react";
import {Routes, Route, useLocation} from 'react-router-dom';
import { useRef } from "react";

import RecetarioInicio from "./RecetarioInicio";


const rutas = {
    '/recetario': '#73C8BE',
    '/recetario/historial': '#73C8BE',
    '/recetario/crear': '#FFFFFF',
    '/recetario/final': '#FFFFFF'
}

function cambiarHeader (pathname, objeto) {
    const fondo = rutas[pathname] || rutas.default;
    elemento.style.backgroundColor;
}

function Recetario () {
    const location = useLocation();
    const header = useRef();

    useEffect(() => {
        cambiarHeader(location.pathname, header.current);
    }, [location.pathname]);

    return(
        <>

        <header ref={header}>
            <p>a</p>
        </header>

        <Routes>
            <Route path="" element={<RecetarioInicio />}/>
        </Routes>
        </>
    )
}

export default Recetario;