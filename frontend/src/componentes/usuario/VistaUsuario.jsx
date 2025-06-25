import React from "react";


import Producto from './Producto';
import BotonFiltrar from './BotonFiltrar'
import BiotoolsHeader from '../../imagenes/BIOTOOLS-19.svg'
import BiotoolsFooter from '../../imagenes/BIOTOOLS-22.svg'


function Usuario () {
    return(
        <>
            <header className='cabecera'>
                    <img className='cabecera-imagen_logo' src={BiotoolsHeader}/>
                    {/* <img className='cabecera-imagen_icono'/>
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
                        <BotonFiltrar />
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
                      <img className='cabecera-imagen_logo' src={BiotoolsFooter}/>
                      {/* <div className='redes'></div> */}
                    </footer>
        </>
    )
}

export default Usuario;