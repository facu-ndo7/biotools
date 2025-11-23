import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Accordion from 'react-bootstrap/Accordion'; 
import Cropper from "react-easy-crop";

import iconoAgregar from '../../iconos/icono_agregar.png';
import borrar from '../../iconos/icono_basurero.png';

function AgregarProducto() {
  const inputRefs = {
    nombre: useRef(),
    descripcion: useRef(),
    precio: useRef(),
    imagenInput: useRef(),
  };

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const getCroppedImage = (imageSrc, cropPixels) => {
  return new Promise((resolve) => {
    const image = new Image();
    image.src = imageSrc;
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = cropPixels.width;
      canvas.height = cropPixels.height;
      const ctx = canvas.getContext('2d');

      ctx.drawImage(
        image,
        cropPixels.x,
        cropPixels.y,
        cropPixels.width,
        cropPixels.height,
        0,
        0,
        cropPixels.width,
        cropPixels.height
      );

      canvas.toBlob((blob) => {
        resolve(blob);
      }, 'image/png');
    };
  });
};




  const [clasificacionesSeleccionadas, setClasificacionesSeleccionadas] = useState();
  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);
  const [variantesStock, setVariantesStock] = useState([]);
  const [profesiones, setProfesiones] = useState([]);
  const [profesionesSeleccionadas, setProfesionesSeleccionadas] = useState([]);

  const navegarA = useNavigate();


  const solicitarProfesiones = () => {
    fetch('http://192.168.1.25/biotools/API/index.php/profesiones-solicitar')
    .then (solicitud => {
      if (!solicitud.ok) throw new Error('Error al procesar la solicitud');

      return solicitud.json();
    })
    .then (respuesta => {
      if (respuesta.length > 0) {
        setProfesiones(respuesta);
      }
    })
    .catch (error => {
      console.error(error.message);
      console.error(error.type);
    })
  }

  useEffect(() => {
    solicitarProfesiones();
  }, []);

  const cargarImagen = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const esImagenValida = ["image/jpeg", "image/png"].includes(archivo.type);
    if (!esImagenValida) return;

    const lector = new FileReader(); 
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
      cancelButtonText: "Cancelar",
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
      setVariantesStock((prev) => [...prev, valores]);
    }
  };

  const agregarProfesion = async () => {
  const { value: profesion } = await Swal.fire({
    title: "Agregar profesión",
    input: "text",
    inputPlaceholder: "Escribe una profesión",
    showCancelButton: true,
    confirmButtonText: "Agregar",
    cancelButtonText: "Cancelar",
    inputValidator: (value) => {
      if (!value.trim()) {
        return "La profesión no puede estar vacía";
      }
    }
  });

  if (profesion) {
    fetch("http://192.168.1.25/biotools/API/index.php/profesiones-agregar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: profesion }),
    })
    .then((solicitud) => {
      if (!solicitud.ok) throw new Error("Error al procesar la solicitud");
      return solicitud.json();
    })
    .then((respuesta) => {
      console.log("Respuesta del servidor: ", respuesta);
      solicitarProfesiones();
    })
    .catch((error) => {
      console.error("Error al agregar profesión: ", error);
    });
  }
};


  const eliminarProfesion = async (profesion_id, profesion_nombre) => {
  const confirmacion = await Swal.fire({
    title: `¿Eliminar "${profesion_nombre}"?`,
    text: "Esta acción no se puede deshacer",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
  });

  if (!confirmacion.isConfirmed) return;

  try {
    const peticion = await fetch("http://192.168.1.25/biotools/API/index.php/profesiones-eliminar", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ id: parseInt(profesion_id) }),
    });

    if (!peticion.ok) {
      throw new Error("Error al procesar la solicitud");
    }

    const respuesta = await peticion.json();

    if (respuesta.success) {
      Swal.fire("Eliminado", "La profesión se eliminó correctamente", "success");
      solicitarProfesiones();
    } else {
      Swal.fire("Error", respuesta.message || "No se pudo eliminar la profesión", "error");
    }
  } catch (error) {
    console.error("Error al eliminar profesión:", error);
    Swal.fire("Error", "Ocurrió un error inesperado", "error");
  }
};


  const enviarProducto = async () => {
  if (!imagenSeleccionada) {
    Swal.fire("Error", "Debes seleccionar una imagen", "error");
    return;
  }

  const imagenBlob = await getCroppedImage(imagenSeleccionada, croppedAreaPixels);

  const reader = new FileReader();
  reader.onloadend = () => {
    const imagenBase64 = reader.result;

    const datos = {
      productoFoto: imagenBase64,
      productoNombre: inputRefs.nombre.current.value.trim(),
      productoDescripcion: inputRefs.descripcion.current.value.trim(),
      productoPrecio: inputRefs.precio.current.value.trim(),
      productoStockTotal: variantesStock.reduce((suma, item) => suma + Number(item.cantidad), 0),
      productoStockVariantes: variantesStock,
      profesionesRelacionadas: profesionesSeleccionadas,
      clasificaciones: clasificacionesSeleccionadas,
    };
    fetch("http://192.168.1.25/biotools/API/index.php/productos-agregar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    })
    .then((res) => {
      if (!res.ok) Swal.fire("Error", "No se ha añadido el producto", "error");
      else Swal.fire("Éxito", "Producto añadido con éxito", "success").then(() => navegarA("/administrador/productos"));
    })
    .catch((err) => {
      console.error(err);
      Swal.fire("Error", "Ocurrió un error inesperado", "error");
    });
  };
  reader.readAsDataURL(imagenBlob);
};



  return (
    <>
      <h1 className="seccionTitulo" id="nuevoProducto">Nuevo producto</h1>

      <div
        className="area-imagen"
        onClick={() => inputRefs.imagenInput.current.click()}
      >
        {imagenSeleccionada ? (
          <div className="area-imagen"> 
            <Cropper
              image={imagenSeleccionada}
              crop={crop}
              zoom={zoom}
              aspect={1} 
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
              style={{
                containerStyle: { borderRadius: " 29px", background: "none" }
              }}
            />
            
          </div>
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
          id="descripcionProducto"
        />

        <input
          className="contenedor-descripciones_input"
          placeholder="Precio"
          type="number"
          ref={inputRefs.precio}
        />

        <button onClick={abrirModalStock} id="boton_stock">
          Stock
        </button>

        <div className="contenedor-coloresStock">
          {variantesStock.map((item, index) => (
            <>
            <p className="contenedor-coloresStock_color" key={index}>
              {item.color}: <span className="contenedor-coloresStock_total-span">{item.cantidad}</span>
            </p>
            </>
          ))}
          <p className="contenedor-coloresStock_total">
            <b>Total: <span className="contenedor-coloresStock_total-span">{" "}</span>
            {variantesStock.reduce(
              (suma, item) => suma + Number(item.cantidad),
              0
            )}
            </b>
          </p>
        </div>

        <Accordion>
          <Accordion.Item eventKey="0" className="acordeon_opcion">
            <Accordion.Header>Profesión</Accordion.Header>
            <Accordion.Body className="contenedor-profesiones">
              {profesiones.length === 0 ? (
                <p>No se han registrado profesiones</p>
              ) : (
                profesiones.map((profesion) => (
                  <>
                  <label key={profesion.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6%' }}>
                    <span className="profesion">{profesion.nombre}</span>
                    <img src={borrar} className="profesiones_borrar" onClick={() => eliminarProfesion(profesion.id, profesion.nombre)}/>
                    <input
                      type="checkbox"
                      value={profesion.nombre}
                      onChange={(e) => {
                        const { checked, value } = e.target;
                        setProfesionesSeleccionadas((prev) =>
                          checked
                          ? [...prev, value]
                          : prev.filter((item) => item !== value)
                        );
                      }}
                      className="contenedor-profesiones_checkbox"
                    />
                  </label>
                  </>
                ))
              )}

              <img
                src={iconoAgregar}
                id="agregarProfesion"
                onClick={agregarProfesion}
                style={{ cursor: 'pointer' }}
              />
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1" className="acordeon_opcion">
            <Accordion.Header>Clasificación</Accordion.Header>
            <Accordion.Body className="contenedor-profesiones">

              <label>
                <span className="profesion">Kit</span>
                <input
                  type="checkbox"
                  value="Kit"
                  checked={clasificacionesSeleccionadas === "Kit"}
                  onChange={(e) => {
                    const { checked, value } = e.target;
                    setClasificacionesSeleccionadas(checked ? value : "");
                  }}
                  className="contenedor-profesiones_checkbox"
                />
              </label>
              <br />
              <label>
                <span className="profesion">Set</span>
                <input
                  type="checkbox"
                  value="Set"
                  checked={clasificacionesSeleccionadas === "Set"}
                  onChange={(e) => {
                    const { checked, value } = e.target;
                    setClasificacionesSeleccionadas(checked ? value : "");
                  }}
                  className="contenedor-profesiones_checkbox"
                />
              </label>

              <br />
              <label>
                <span className="profesion">Producto</span>
                <input
                  type="checkbox"
                  value="Producto"
                  checked={clasificacionesSeleccionadas === "Producto"}
                  onChange={(e) => {
                    const { checked, value } = e.target;
                    setClasificacionesSeleccionadas(checked ? value : "");
                  }}
                  className="contenedor-profesiones_checkbox"
                />
              </label>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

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
