export async function solicitarProductos(pagina = 1, limite = 8, busqueda = "") {
  try {
    const url = new URL("http://localhost:8080/API/index.php/productos-solicitar");
    url.searchParams.append("pagina", pagina);
    url.searchParams.append("limite", limite);
    if (busqueda) url.searchParams.append("busqueda", busqueda);

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      console.error("Error en la solicitud");
      return null;
    }

    const data = await respuesta.json();
    return data; // { total, productos }
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}
