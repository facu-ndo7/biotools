const fondosPorRuta = {
  "/administrador/": "linear-gradient(#73C8BE 20%, #FFFFFF 100%)",
  "/administrador/productos": "linear-gradient(#73C8BE 20%, #FFFFFF 100%)",
  "/administrador/pedidos": "linear-gradient(#FFC281, #FFFFFF)",
  "/administrador/clientes": "linear-gradient(90deg, rgba(209, 193, 220, 1) 29%, rgba(163, 179, 204, 1) 80%, rgba(146, 174, 198, 1) 100%, rgba(164, 198, 169, 1) 93%, rgba(115, 200, 190, 1) 100%)",
  "/administrador/reclamos": "pink",
  "/administrador/agregar-productos": "linear-gradient(#FFFFFF, rgb(130, 223, 212))",
  "/": "white",
  "/ver-mas": "white",
  "/carrito": "white",
  "/factura": "white",
  "/mensaje": "linear-gradient(rgba(184, 255, 246, 0.58))",
  "/mensajeE": "linear-gradient(#73C8BE, #FFFFFF)",
  "/mensaje-efectivo": "linear-gradient(rgba(184, 255, 246, 0.58))",
  "/login": "linear-gradient(#FFFFFF)",
  "/registro": "linear-gradient(#FFFFFF)",
  "/consultas": "linear-gradient(to bottom, #FFFFFF 60%, #73C8BE 80%)",
  "/consulta-mensaje": "linear-gradient(to bottom, #FFFFFF 40%, #73C8BE 100%)"
};

function cambiarBackground(pathname) {
  const fondo = Object.entries(fondosPorRuta)
    .sort((a, b) => b[0].length - a[0].length)
    .find(([ruta]) => pathname.startsWith(ruta))?.[1];

  Object.assign(document.body.style, {
    background: fondo || "white",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
  });
}

export default cambiarBackground;
