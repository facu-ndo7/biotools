import React, { useState, useEffect } from "react";
import LogoCarrito from '../../iconos/icono_maletinNaranja.svg';
import { useNavigate } from "react-router-dom";

function Carrito ({className}) {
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
            <img className='icono_carrito' src={LogoCarrito} style={{cursor: "pointer"}} onClick={() => navegar('/carrito')}/>
            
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
