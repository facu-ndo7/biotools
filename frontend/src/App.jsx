import React from 'react';
import './App.css';

import Producto from './componentes/Producto';

function App() {

  return (
    <> 
      <header className='cabecera'>
        {/* <img className='cabecera-imagen_logo'/>
        <img className='cabecera-imagen_icono'/>
        <img className='cabecera-imagen_icono'/> */}

        <nav className='menu'>
          <a href="#" className="menu-opciones">Inicio</a>
          <a href="#" className="menu-opciones">Productos</a>
          <a href="#" className="menu-opciones">Contacto</a>
        </nav>
        
      </header>

      <div className='payload'>
          <div className='payload-bienvenida'>
            <h3 className='payload-bienvenida_titulo'>Armá tu Maletín Biotools (chequear)</h3>
            <p className='payload-bienvenida_descripcion'>Encontrá las herramientas esenciales para tu bienestar y para cada especialidad</p>
          </div>
        </div>

        <div className='seccion-productos'>
          <nav className='seccion-productos_navegador'>
            <button className='seccion-productos_botonFiltrar'>Filtrar</button>
            {/* <img className='seccion-productos_iconos'/>
            <img className='seccion-productos_iconos'/> */}
          </nav>

          <div>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
            <Producto nombre_producto="Kit miofuncional" precio_producto="20.000,00"/>
          </div>
          
        </div>

        <footer className='footer'>
          {/* <img className='footer-logo'/>
          <div className='redes'></div> */}
        </footer>
    </>
  )
}

export default App
