import {React, useRef, useState} from "react";

function AgregarProducto () {

    const input = useRef()
    const [imagen, setImagen] = useState(null);

    function cargarImagen (disparador) {
        const archivo = disparador.target.files[0];

        if (archivo && (archivo.type === 'image/jpeg' || archivo.type === 'image/png')) {
            const lector = new FileReader();

            lector.onload = (evento) => {
                setImagen(evento.target.result)
            }

            lector.readAsDataURL(archivo);
        }
    }

    
    return(
        <>
            <h1 className="nuevo-producto">Nuevo producto</h1>

            <div className="area-imagen" onClick={() => input.current.click()}>
                {imagen ? (
                    <img className="imagen-cargada" src={imagen} />
                ) : (
                    <span>
                        <button class="boton_imagen">+</button>
                    </span>
                )}

                <input type="file" accept="image/*" ref={input} className="input-subir" onChange={cargarImagen} />
            </div>

            <div>

            </div>
        </>
    )
}

export default AgregarProducto