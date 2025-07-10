import React, { useState, useRef, useEffect, use } from "react";
import lupa from '../../iconos/buscador.png';

function Buscador () {
    const [filtros, setFiltros] = useState(false);
    const botonFiltrar = useRef(null);
    const contenedorFiltros = useRef(null);

    function mostrarFiltros() {
        setFiltros(true);
    }

    useEffect(() => {
        function detectarFoco(event) {
            if ((botonFiltrar.current || contenedorFiltros.current) && !contenedorFiltros.current.contains(event.target)) {
                setFiltros(false);
            }
        }

        document.addEventListener("mousedown", detectarFoco);
        return () => {
            document.removeEventListener("mousedown", detectarFoco);
        };
    }, []);

    return (
        <>
            <div className="contenedor-buscador">
                <button ref={botonFiltrar} className="contenedor-buscador_boton" onClick={mostrarFiltros}>
                    FILTRAR
                </button>

                <input className="contenedor-buscador_busqueda" />
                <img src={lupa} className="contenedor-buscador_lupa" />
            </div>

            {filtros && (
                <div className="contenedor-filtros" ref={contenedorFiltros}>
                    <input type="checkbox" className="contenedor-filtros_opcion"/>
                    <input type="checkbox" className="contenedor-filtros_opcion"/>
                    <input type="checkbox" className="contenedor-filtros_opcion"/>
                </div>
            )}
        </>
    );
}

export default Buscador;
