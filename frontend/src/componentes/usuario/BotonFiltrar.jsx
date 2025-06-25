import React, { useState } from "react";

function BotonFiltrar() {

    const [filtro, setFiltro] = useState(0);

    function opcionesFiltros() {
        setFiltro(1);
    }




    return (
        <>
            <button className='seccion-productos_botonFiltrar' onClick={opcionesFiltros}>Filtrar</button>

            {filtro === 1 && (
                <div className="contenedor-filtros">
                    <div className="contenedor-filtros_opciones">
                        <input type="checkbox" className="contenedor-filtros_opcion" />
                        <input type="checkbox" className="contenedor-filtros_opcion" />
                        <input type="checkbox" className="contenedor-filtros_opcion" />
                        <input type="checkbox" className="contenedor-filtros_opcion" />
                        <input type="checkbox" className="contenedor-filtros_opcion" />
                    </div>
                </div>
            )}
        </>
    )
}

export default BotonFiltrar;
