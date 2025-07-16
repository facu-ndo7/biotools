import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AgregarProducto() {
  const refs = {  /* Creo un objeto para guardar todas las referencias */
    nombre: useRef(),
    descripcion: useRef(),
    precio: useRef(),
    // cantidad: useRef(),
    cantidadStock: useRef(),
    color: useRef(),
    input: useRef(),
  };

  const contenedorStockRef = useRef(null); /* Referencia al contenedor para cargar el stock */
  const botonStockRef = useRef(null); /* Referencia al boton que desplegará el contenedor */

  const [imagen, setImagen] = useState(null);
  const [agregarStock, setAgregarStock] = useState(false);
  const [stockColores, setStockColores] = useState([]);


  const navegarA = useNavigate();

  const cargarImagen = (e) => {
    const archivo = e.target.files[0]; /* Selecciona el primer archivo del lanzador del evento */
    if (!archivo) return; /* Return, en este contexto, funciona como exit o break */

    const esImagenValida = ["image/jpeg", "image/png"].includes(archivo.type); /* .includes compara valores */
    if (!esImagenValida) return;

    const lector = new FileReader();
    lector.onload = (evento) => setImagen(evento.target.result);
    lector.readAsDataURL(archivo);
  };

  const guardarColor = () => {
  const colores = {
    cantidad: refs.cantidadStock.current.value,
    color: refs.color.current.value,
  };

  setStockColores((prev) => [...prev, colores]);
  setAgregarStock(false);
};


  const desplegarStock = () => {
    setAgregarStock(true);
  };

  useEffect(() => {
    const manejarClickFuera = (event) => {
      if (
        contenedorStockRef.current &&
        !contenedorStockRef.current.contains(event.target) && /* .contains() verifica que un elemento es igual o descendiente de otro */
        botonStockRef.current &&
        !botonStockRef.current.contains(event.target)
      ) {
        setAgregarStock(false);
      }
    };

    document.addEventListener("mousedown", manejarClickFuera);
    return () => {
      document.removeEventListener("mousedown", manejarClickFuera);
    };
  }, []);

  const agregar = () => {
    const datos = {
      productoFoto: imagen,
      productoNombre: refs.nombre.current.value,
      productoDescripcion: refs.descripcion.current.value,
      productoPrecio: refs.precio.current.value
      // productoCantidad: refs.cantidad.current.value, arreglar logica
    };

    fetch("http://localhost:8080/API/index.php/agregar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    })
      .then((respuesta) => {
        if (!respuesta.ok) {
          console.error("No se ha añadido el producto");
        } else {
          console.log("Producto añadido con éxito");
          navegarA("/productos");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <>
      <h1 className="nuevo-producto">Nuevo producto</h1>

      <div className="area-imagen" onClick={() => refs.input.current.click()}> {/* Simula un click */}
        {imagen ? (
          <img className="imagen-cargada" src={imagen} alt="Producto" />
        ) : (
          <button className="boton_imagen">+</button>
        )}
        <input
          type="file"
          accept="image/*"
          ref={refs.input}
          className="input-subir"
          onChange={cargarImagen}
        />
      </div>

      <div className="contenedor-descripciones">
        <input
          className="contenedor-descripciones_input"
          placeholder="Nombre del producto"
          ref={refs.nombre}
        />

        <textarea
          className="contenedor-descripciones_input"
          placeholder="Descripción del producto"
          rows={5}
          ref={refs.descripcion}
        />

        <button ref={botonStockRef} onClick={desplegarStock} id='boton_stock'>
          Stock
        </button>

        {agregarStock && (
          <div className="stock-fondo">
            <div className="contenedor-opcionStock" ref={contenedorStockRef}>
              <p className="contenedor-opcionStock_p">Cantidad</p>
              <input className="contenedor-opcionStock_input" id="cantidad" ref={refs.cantidadStock} />
              <p className="contenedor-opcionStock_p">Color</p>
              <input className="contenedor-opcionStock_input" ref={refs.color} />
              <button onClick={() => guardarColor()}>Agregar</button>
            </div>
          </div>
        )}

          <div className="contenedor-colores">
            {stockColores.map((item, index) => (
              <p className="contenedor-colores_color" key={index}>
                {item.color}: {item.cantidad}
              </p>
            ))}

            <p>Total: {
              stockColores.reduce((suma, item) => suma + Number(item.cantidad), 0)
            }</p>
        </div>


        <input
          className="contenedor-descripciones_input"
          placeholder="Precio"
          type='number'
          ref={refs.precio}
        />

        <button
          className="contenedor-descripciones_boton"
          onClick={agregar}
        >
          Añadir producto
        </button>
      </div>
    </>
  );
}

export default AgregarProducto;
