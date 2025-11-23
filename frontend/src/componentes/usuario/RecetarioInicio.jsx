import React from "react";
import { useNavigate } from "react-router-dom";

import Agregar from '../../iconos/ICONOS BIOTOOLS_AGREGAR AMARILLO.png';

function RecetarioInicio() {
    const navegar = useNavigate();

    return (
        <>
            <div className="recetario-inicio">
                <img
                    className="recetario-inicio_btn"
                    src={Agregar}
                    onClick={() => navegar("crear")}
                />
                <p className="recetario-inicio_descripcion">
                    Crear nuevas recomendaciones
                </p>
            </div>
        </>
    );
}

export default RecetarioInicio;
