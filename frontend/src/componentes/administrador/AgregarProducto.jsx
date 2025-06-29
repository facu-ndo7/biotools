import {React, useRef, useState} from "react";
import { useNavigate } from 'react-router-dom';

function AgregarProducto () {

    const navegarA = useNavigate();

    const nombre = useRef()
    const descripcion = useRef()
    const precio = useRef()
    const cantidad = useRef()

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

    function agregar (foto, nombre, descripcion, precio, cantidad) {
        fetch ('http://localhost:8080/API/index.php/agregar', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                'productoFoto': foto,
                'productoNombre': nombre,
                'productoDescripcion': descripcion,
                'productoPrecio': precio,
                'productoCantidad': cantidad
            })
        })
        .then(respuesta => {
            if (!respuesta.ok) {
                console.error("No se ha añadido el producto")
            } else {
                console.log("Producto añadido con éxito")

                navegarA('/productos');
            }
        })
        .catch(error => {
            console.error(error.type)
        })
    }

    
    return(
        <>
            <h1 className="nuevo-producto">Nuevo producto</h1>

            <div className="area-imagen" onClick={() => input.current.click()}>
                {imagen ? (
                    <img className="imagen-cargada" src={imagen} />
                ) : (
                    <span>
                        <button className="boton_imagen">+</button>
                    </span>
                )}

                <input type="file" accept="image/*" ref={input} className="input-subir" onChange={cargarImagen} />
            </div>

            <div className="contenedor-descripciones">
                <input className="contenedor-descripciones_input" placeholder="Nombre del producto" ref={nombre}/>
                <textarea className="contenedor-descripciones_input" placeholder="Descripción del producto" rows={5} cols={21} ref={descripcion}/>
                <input className="contenedor-descripciones_input" placeholder="Precio" ref={precio}/>
                <input className="contenedor-descripciones_input" placeholder="Cantidad" ref={cantidad}/>
                <button className="contenedor-descripciones_boton" onClick={() => agregar(imagen, nombre.current.value, descripcion.current.value, precio.current.value, cantidad.current.value)}>Añadir producto</button>
            </div>
        </>
    )
}

export default AgregarProducto