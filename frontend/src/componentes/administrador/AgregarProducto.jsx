import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AgregarProducto() {
  const inputRefs = {
    nombre: useRef(),
    descripcion: useRef(),
    precio: useRef(),
    cantidadStock: useRef(),
    color: useRef(),
    imagenInput: useRef()
  };

  const stockModalRef = useRef(null);
  const abrirStockBtnRef = useRef(null);

  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);
  const [modalStockVisible, setModalStockVisible] = useState(false);
  const [variantesStock, setVariantesStock] = useState([]);

  const navegarA = useNavigate();

  const cargarImagen = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const esImagenValida = ["image/jpeg", "image/png"].includes(archivo.type);
    if (!esImagenValida) return;

    const lector = new FileReader();
    lector.onload = (evento) => setImagenSeleccionada(evento.target.result);
    lector.readAsDataURL(archivo);
  };

  const agregarVarianteStock = () => {
    const nuevaVariante = {
      cantidad: inputRefs.cantidadStock.current.value,
      color: inputRefs.color.current.value,
    };

    setVariantesStock((prev) => [...prev, nuevaVariante]);
    setModalStockVisible(false);
  };

  const abrirModalStock = () => {
    setModalStockVisible(true);
  };

  useEffect(() => {
    const manejarClickFuera = (event) => {
      if (
        stockModalRef.current &&
        !stockModalRef.current.contains(event.target) &&
        abrirStockBtnRef.current &&
        !abrirStockBtnRef.current.contains(event.target)
      ) {
        setModalStockVisible(false);
      }
    };

    document.addEventListener("mousedown", manejarClickFuera);
    return () => {
      document.removeEventListener("mousedown", manejarClickFuera);
    };
  }, []);

  const enviarProducto = () => {
    const totalStock = variantesStock.reduce(
    (suma, item) => suma + Number(item.cantidad),
    0
  );

  const datos = {
    productoFoto: imagenSeleccionada,
    productoNombre: inputRefs.nombre.current.value,
    productoDescripcion: inputRefs.descripcion.current.value,
    productoPrecio: inputRefs.precio.current.value,
    productoStockTotal: totalStock,
    productoStockVariantes: variantesStock
  };

    fetch("http://localhost:8080/API/index.php/agregar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    })
      .then((res) => {
        if (!res.ok) {
          console.error("No se ha añadido el producto");
        } else {
          console.log("Producto añadido con éxito");
          navegarA("/productos");
        }
      })
      .catch(console.error);
  };

  return (
    <>
      <h1 className="nuevo-producto">Nuevo producto</h1>

      <div
        className="area-imagen"
        onClick={() => inputRefs.imagenInput.current.click()}
      >
        {imagenSeleccionada ? (
          <img
            className="imagen-cargada"
            src={imagenSeleccionada}
            alt="Producto"
          />
        ) : (
          <button className="boton_imagen">+</button>
        )}
        <input
          type="file"
          accept="image/*"
          ref={inputRefs.imagenInput}
          className="input-subir"
          onChange={cargarImagen}
        />
      </div>

      <div className="contenedor-descripciones">
        <input
          className="contenedor-descripciones_input"
          placeholder="Nombre del producto"
          ref={inputRefs.nombre}
        />

        <textarea
          className="contenedor-descripciones_input"
          placeholder="Descripción del producto"
          rows={5}
          ref={inputRefs.descripcion}
        />

        <button
          ref={abrirStockBtnRef}
          onClick={abrirModalStock}
          id="boton_stock"
        >
          Stock
        </button>

        {modalStockVisible && (
          <div className="stock-fondo">
            <div className="contenedor-opcionStock" ref={stockModalRef}>
              <p className="contenedor-opcionStock_p">Cantidad</p>
              <input
                className="contenedor-opcionStock_input"
                id="cantidad"
                ref={inputRefs.cantidadStock}
              />
              <p className="contenedor-opcionStock_p">Color</p>
              <input
                className="contenedor-opcionStock_input"
                ref={inputRefs.color}
              />
              <button onClick={agregarVarianteStock}>Agregar</button>
            </div>
          </div>
        )}

        <div className="contenedor-coloresStock">
          {variantesStock.map((item, index) => (
            <p className="contenedor-coloresStock_color" key={index}>
              {item.color}: {item.cantidad}
            </p>
          ))}

          <p>
            Total:{" "}
            {variantesStock.reduce(
              (suma, item) => suma + Number(item.cantidad),
              0
            )}
          </p>
        </div>

        <input
          className="contenedor-descripciones_input"
          placeholder="Precio"
          type="number"
          ref={inputRefs.precio}
        />

        <button
          className="contenedor-descripciones_boton"
          onClick={enviarProducto}
        >
          Añadir producto
        </button>
      </div>
    </>
  );
}

export default AgregarProducto;
