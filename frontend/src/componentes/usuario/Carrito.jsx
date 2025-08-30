import React, { useState, useEffect } from "react";
import LogoCarrito from '../../iconos/icono_maletinNaranja.svg';
import LogoCarritoAzul from '../../iconos/icono_maletin.svg';
import { useNavigate } from "react-router-dom";

function Carrito ({className, seccion}) {
    const [productosCarrito, setProductosCarrito] = useState([]);
    const navegar = useNavigate();

    useEffect(() => {
        const carrito = JSON.parse(localStorage.getItem('carrito'));
        if (carrito) {
            setProductosCarrito(carrito);
        }
    }, []);

    return (
        <>
            {seccion === 'inicio' ? (
                <img className='icono_carritoVerMas' src={LogoCarritoAzul} style={{cursor: "pointer"}} onClick={() => navegar('/carrito')} title="Carrito"/>
            ) : (
                <img className='icono_carrito' src={LogoCarrito} style={{cursor: "pointer"}} onClick={() => navegar('/carrito')} title="Carrito"/>
            )}
            
            <div className="contenedor-contadorProductos">
                {productosCarrito.length > 0 && (
                    <p className={className}>
                        {productosCarrito.length}
                    </p>
                )}
            </div>
        </>
    );
}

export default Carrito;
