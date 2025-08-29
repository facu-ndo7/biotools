import React from "react";
import Swal from 'sweetalert2';
import Eliminar from '../../iconos/icono_eliminar.png';
import Editar from '../../iconos/icono_editar.png';

function ProductoAdministrador ({imagen, id, cantidad}) {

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
                fetch('http://localhost:8080/API/index.php/productos-eliminar', {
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
    }

    return(
        <>
        <div className="contenedor-productoAdministrador">
            <img src={imagen} className="contenedor-productoAdministrador_imagen"/>

            {cantidad > 0 ? (
                <>
                <img src={Eliminar} className="contenedor-productoAdministrador_icono" id="btn-eliminar" onClick={() => eliminarProducto()}/>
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