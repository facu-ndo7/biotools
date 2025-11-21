import React, { useState } from "react";
import Swal from 'sweetalert2';
import Eliminar from '../../iconos/icono_eliminar.png';
import Editar from '../../iconos/icono_editar.png';

function ProductoAdministrador ({imagen, id, cantidad, nombre, descripcion, precio}) {

    const [colores, setColores] = useState([]);

    const eliminarProducto = () => {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "¡No podrás revertir esto!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminarlo'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch('http://192.168.1.25/biotools/API/index.php/productos-eliminar', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({ id: parseInt(id) })
                })
                .then (respuesta => {
                    if (!respuesta.ok) throw new Error('Error en la respuesta del servidor');

                    return respuesta.json();
                })
                .then (mensaje => {
                    if (mensaje) {
                        Swal.fire(
                            'Eliminado',
                            'El producto ha sido eliminado.',
                            'success'
                        );
                    }
                })
                .catch (error => {
                    Swal.fire(
                        'Error',
                        'No se pudo eliminar el producto. Inténtalo de nuevo más tarde.',
                        'error'
                    );

                    console.error('Error al eliminar el producto:', error);
                });
            }
        })
    };

    async function detallesProducto (producto_id) {

        try {
            const solicitud_colores = await fetch('http://192.168.1.25/biotools/API/index.php/colores-solicitar', {
                method: 'POST',
                headers: {'Content-type':'application/json'},
                body: JSON.stringify({
                'producto_id' : parseInt(producto_id)
                })
            });

            if (!solicitud_colores.ok) throw new Error('Error al recibir los colores del producto');

            const respuesta_colores = await solicitud_colores.json();
            setColores(respuesta_colores);
        }
        catch(error) {
            console.error(error.message);
        }

        Swal.fire({
            html: `
                <label class="label-descripciones">Nombre</label>
                <input type="text" value="${nombre}" class="input-descripciones" id="nombre_producto"/>
                
                <label class="label-descripciones">Descripción</label>
                <textarea class="input-descripciones" id="textarea-descripciones">${descripcion}</textarea>
                
                <label class="label-descripciones">Precio</label>
                <input type="number" value="${precio}" class="input-descripciones" id="precio_producto"/>
                
                <label class="label-descripciones">Colores</label>
                <div id="contenedor-colores">
                    ${colores.map(color => `
                        <div class="color-item" style="display:flex; align-items:center; margin-bottom:5px;">
                            <input type="text" value="${color.color}" id=${color.id} class="input-descripciones-color"/>
                            <input type="number" value="${color.cantidad}" class="input-color-picker"/>
                        </div>
                    `).join('')}
                </div>
            `,
            confirmButtonText: "Editar"
        })
        .then((resultado) => {
            if (resultado.isConfirmed) {
                const nombre_producto = document.getElementById('nombre_producto').value;
                const descripcion_producto = document.getElementById('textarea-descripciones').value;
                const precio_producto = document.getElementById('precio_producto').value;
                const colorItems = document.querySelectorAll('#contenedor-colores .color-item');
                const colores_actualizados = Array.from(colorItems).map(item => {
                    const nombre = item.querySelector('.input-descripciones-color').value;
                    const cantidad = item.querySelector('.input-color-picker').value;
                    const id = parseInt(item.querySelector('.input-descripciones-color').id);
                    return { id, nombre, cantidad };
                });

                fetch('http://192.168.1.25/biotools/API/index.php/productos-editar', {
                    method: 'POST',
                    headers: {'Content-Type':'application/json'},
                    body: JSON.stringify({
                        producto_id: parseInt(id),
                        nombre_producto,
                        descripcion_producto,
                        precio_producto: parseFloat(precio_producto),
                        colores: colores_actualizados
                    })
                })
                .then(res => {
                    if (!res.ok) throw new Error('Error al enviar las actualizaciones');
                    return res.json();
                })
                .then(data => {
                    Swal.fire({ title: data.message });
                })
                .catch(error => console.error(error.message));
            }
        });
    };

    return(
        <>
        <div className="contenedor-productoAdministrador">
            <img src={imagen} className="contenedor-productoAdministrador_imagen"/>

            {cantidad > 0 ? (
                <>
                <img src={Eliminar} className="contenedor-productoAdministrador_icono" id="btn-eliminar" onClick={() => eliminarProducto()}/>
                <img src={Editar} className="contenedor-productoAdministrador_icono" id="btn-editar" onClick={() => detallesProducto(id)}/>
                </>
            ):(
                <>
                <div className="contenedor-NoStock">
                    <p className="contenedor-NoStock_mensaje">Sin stock</p>
                </div>
                <img src={Eliminar} className="contenedor-productoAdministrador_icono" id="btn-eliminar" onClick={() => eliminarProducto()}/>
                </>
            )}
        </div>
        </>
    )
}

export default ProductoAdministrador;