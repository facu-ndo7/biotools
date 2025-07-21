import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function AgregarProducto() {
  const inputRefs = {
    nombre: useRef(),
    descripcion: useRef(),
    precio: useRef(),
    imagenInput: useRef()
  };

  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);
  const [variantesStock, setVariantesStock] = useState([]);
  const navegarA = useNavigate();

  const cargarImagen = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const esImagenValida = ["image/jpeg", "image/png"].includes(archivo.type);
    if (!esImagenValida) return;

    const lector = new FileReader();  //? Funciones de FileReader()
    lector.onload = (evento) => setImagenSeleccionada(evento.target.result);
    lector.readAsDataURL(archivo);
  };

  const abrirModalStock = async () => {
    const { value: valores } = await Swal.fire({
      title: "Agregar variante de stock",
      html: `
        <input id="swal-cantidad" class="swal2-input" type="number" placeholder="Cantidad">
        <input id="swal-color" class="swal2-input" placeholder="Color">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Agregar",
      preConfirm: () => {
        const cantidad = document.getElementById("swal-cantidad").value;
        const color = document.getElementById("swal-color").value;

        if (!cantidad || !color) {
          Swal.showValidationMessage("Ambos campos son requeridos");
          return false;
        }

        return { cantidad, color };
      },
    });

    if (valores) {
      setVariantesStock((prev) => [...prev, valores]); //? [...prev]
    }
  };

  const enviarProducto = () => {
    const nombre = inputRefs.nombre.current.value.trim();
    const descripcion = inputRefs.descripcion.current.value.trim();
    const precio = inputRefs.precio.current.value.trim();

    const totalStock = variantesStock.reduce(
      (suma, item) => suma + Number(item.cantidad),
      0
    );

    // Validaciones
    if (!imagenSeleccionada || !nombre || !descripcion || !precio || variantesStock.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor, completa todos los campos y añade al menos una variante de stock.'
      });
      return;
    }

    // Si todo está completo
    const datos = {
      productoFoto: imagenSeleccionada,
      productoNombre: nombre,
      productoDescripcion: descripcion,
      productoPrecio: precio,
      productoStockTotal: totalStock,
      productoStockVariantes: variantesStock,
    };

    Swal.fire({
      title: '¿Confirmar producto?',
      text: "Se añadirá el producto a la base de datos",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, añadir',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch("http://localhost:8080/API/index.php/agregar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datos),
        })
        .then((res) => {
          if (!res.ok) {
            Swal.fire("Error", "No se ha añadido el producto", "error");
          } else {
            Swal.fire("Éxito", "Producto añadido con éxito", "success").then(() =>
              navegarA("/productos")
            );
          }
        })
        .catch((err) => {
          console.error(err);
          Swal.fire("Error", "Ocurrió un error inesperado", "error");
        });
    }
  });
};



  return (
    <>
      <h1 className="seccionTitulo">Nuevo producto</h1>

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

        <button onClick={abrirModalStock} id="boton_stock">
          Stock
        </button>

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
