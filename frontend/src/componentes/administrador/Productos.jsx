import { React, useEffect, useState} from "react";
import { useNavigate } from 'react-router-dom'
import Producto from "./Producto";


function Productos () {
    const navegar = useNavigate()
    const [estado, setEstado] = useState(false)
    const [productos, setProductos] = useState([])

    function mostrarProductos () {
        fetch('http://localhost:8080/API/index.php/solicitar')
        .then(respuesta => {
            if (!respuesta.ok) {
                console.error('Error en la solicitud')
            } else {
                return respuesta.json()
            }
        })
        .then(data => {
            if (data) {
                setEstado(true)
                setProductos(data)
            }
        })
        .catch(error => {
            console.error('Error: ' + error)
        })
    }

    useEffect(() => {
        mostrarProductos();
    }, [])

    return(
        <>
            <h1 className="productos">PRODUCTOS</h1>
            {estado && productos.map((producto) => (
            <Producto
                key={producto.id}
                imagen={`http://localhost:8080/API/controladores/productos/${producto.imagen}`}
            />
        ))}
            <button onClick={() => navegar('/agregar-productos')} className="boton_agregar">+</button>
        </>
    )
}

export default Productos