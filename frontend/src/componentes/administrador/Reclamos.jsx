import React from "react";
import icono_ver from '../../iconos/icono_ojo.png';
import icono_basura from '../../iconos/icono_basurero.png';

function Reclamos({asunto, fecha, estado}) {
    return(
        <>
        <div className="contenedor_reclamos">
            <p className="contenedor_reclamos-info">{asunto}</p>
            <p className="contenedor_reclamos-info">{fecha}</p>
            <p className="contenedor_reclamos-info">{estado}</p>

            <img src={icono_ver} className="contenedor_reclamos-icono" />
            <img src={icono_basura} className="contenedor_reclamos-icono" />
        </div>
        </>
    )
}

export default Reclamos;