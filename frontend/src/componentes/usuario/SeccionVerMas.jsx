import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from 'react-router-dom';
import { useParams, useSearchParams } from "react-router-dom";

import ColoresOpcion from "./ColoresOpcion";
import Producto from "./Producto.jsx";

import Flecha_izquierda from '../../iconos/flecha_izquierda.png';
import Flecha_derecha from '../../iconos/flecha_derecha.png';
import Personaje_dato from '../../imagenes/personaje/personaje_dato.svg';

import logo_biotools from '../../iconos/simbolo_de_biotools-26.png';

function SeccionVerMas () {
    const navigate = useNavigate();
    const { id: productoId } = useParams();
    const [searchParams] = useSearchParams();
    const profesion = searchParams.get("profesion");

    const [informacion, setInformacion] = useState(null);
    const [cantidad, setCantidad] = useState(1);
    const [colorSeleccionado, setColorSeleccionado] = useState(null);
    const [relaciones, setRelaciones] = useState([]);
    const [pagina, setPagina] = useState(0);
    const [mensajeStock, setMensajeStock] = useState("");

    const productosPorPagina = 2;
    const totalPaginas = Math.ceil(relaciones.length / productosPorPagina);

    function agregarCarrito(nombre, producto_id, imagen, precio, cantidad) {
        if (!colorSeleccionado) {
            Swal.fire({
                icon: 'warning',
                title: 'Seleccioná un color antes de continuar',
                confirmButtonText: 'OK'
            });
            return;
        }

        const nuevoProducto = {
            nombre,
            producto_id,
            imagen,
            precio,
            cantidad,
            color: colorSeleccionado
        };

        const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        carrito.push(nuevoProducto);
        localStorage.setItem('carrito', JSON.stringify(carrito));

        Swal.fire({
            toast: true,
            position: 'top',
            icon: 'success',
            title: `"${nombre}" se ha añadido a tu carrito`,
            showConfirmButton: true,
            confirmButtonText: 'Ver carrito',
            timer: 2300,
            timerProgressBar: true
        }).then((result) => {
            if (result.isConfirmed) {
                navigate('/carrito');
            }
        });
    }

    async function productoVer() {
        try {
            const solicitud = await fetch('http://192.168.1.15/biotools/API/index.php/selector', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({ producto: parseInt(productoId) })
            });

            if (!solicitud.ok) {
                throw new Error('Error en la solicitud');
            }

            const respuesta = await solicitud.json();
            setInformacion(respuesta);
        } catch (error) {
            console.error(error.message);
        }
    }

    async function productosRelacionados () {
        try {
            const request = await fetch('http://192.168.1.15/biotools/API/index.php/productos-relacionados', {
                method: 'POST',
                headers: {'Content-type':'application/json'},
                body: JSON.stringify({
                    profesion: parseInt(profesion),
                    producto_id: parseInt(productoId)
                })
            });

            if (!request.ok) throw new Error('Error en la solicitud');

            const productos_relacionados = await request.json();
            setRelaciones(productos_relacionados);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        productoVer();
        productosRelacionados();
    }, [productoId, profesion]);

    const productosMostrados = relaciones.slice(pagina * productosPorPagina, (pagina + 1) * productosPorPagina);

    return (
        <>
            {informacion ? (
                <>
                    <div className="verMas-cabeceras">
                        <img src={logo_biotools} className="logo_biotools" />
                        <img 
                            src={`http://192.168.1.15/biotools/API/controladores/productos/entradas/${informacion.imagen}`}
                            className="verMas-cabeceras_imagen"
                        />
                        <p className="verMas-cabeceras_producto">{informacion.producto}</p>
                    </div>

                    <div className="verMas-informacion">
                        <p className="verMas-informacion_precio">
                            {new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(informacion.precio)}
                        </p>


                        <input 
                            className="verMas-informacion_cantidad" 
                            type="number"
                            min={1}
                            max={informacion.stock} 
                            value={cantidad}
                            onChange={(e) => {
                                const valor = Number(e.target.value);

                                if (valor > informacion.stock) {
                                    setCantidad(informacion.stock);
                                    setMensajeStock(`Lo lamentamos, solo nos queda ${informacion.stock} en stock.`);
                                } else if (valor < 1) {
                                    setCantidad(1);
                                    setMensajeStock(""); 
                                } else {
                                    setCantidad(valor);
                                    setMensajeStock(""); 
                                }
                            }}
                        />

                        {mensajeStock && <p className="mensajeStock">{mensajeStock}</p>}

                        <ColoresOpcion onColorSeleccionado={setColorSeleccionado} />

                        <button className="verMas-informacion_boton" onClick={() =>
                            agregarCarrito(informacion.nombre, informacion.id, informacion.imagen, informacion.precio, cantidad)
                        }>
                            AGREGAR AL CARRITO
                        </button>

                        <p className="verMas-informacion_plus">
                            Este producto podría llegar a tu domicilio dentro de 7 a 10 días hábiles.
                        </p>
                    </div>

                    <p className="verMas-informacion_descripcion">Descripción</p>

                    <div className="contenedor-verMas_descripcion">
                        <p className="contenedor-verMas_descripcionP">{informacion.descripcion}</p>
                        <img src={Personaje_dato} className="contenedor-verMas_descripcionImg" />
                    </div>

                    {relaciones.length > 0 && (
                        <div>
                            <h3 className='productosRelacionados-titulo'>Completa tu maletín</h3>

                            <div className='contenedor_productosRelacionados'>
                                <img 
                                    src={Flecha_izquierda}
                                    id="flecha_izquierda"
                                    className="contenedor_productosRelacionados-btn"
                                    onClick={() => setPagina(p => Math.max(0, p - 1))}
                                    disabled={pagina === 0}
                                />

                                {productosMostrados.map(productoRelacionado => (
                                    <Producto
                                        key={productoRelacionado.id}
                                        id={productoRelacionado.id}
                                        imagen={`http://192.168.1.15/biotools/API/controladores/productos/entradas/${productoRelacionado.imagen}`}
                                        nombre={productoRelacionado.nombre}
                                        precio={productoRelacionado.precio}
                                        profesion={productoRelacionado.profesion}
                                    />
                                ))}

                                <img 
                                    src={Flecha_derecha}
                                    className="contenedor_productosRelacionados-btn"
                                    id="flecha_derecha"
                                    onClick={() => setPagina(p => Math.min(totalPaginas - 1, p + 1))}
                                    disabled={pagina === totalPaginas - 1}
                                />
                            </div>
                        </div>
                    )}
                </>
            ) : (
                <p>Cargando información...</p>
            )}
        </>
    );
}

export default SeccionVerMas;
