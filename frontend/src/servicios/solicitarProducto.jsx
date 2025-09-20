export async function solicitarProductos(pagina = 1, limite = 8, busqueda = "") {
  try {
    const url = new URL("http://192.168.1.15/biotools/API/index.php/productos-solicitar");
    url.searchParams.append("pagina", pagina);
    url.searchParams.append("limite", limite);
    if (busqueda) url.searchParams.append("busqueda", busqueda);

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      console.error("Error en la solicitud");
      return null;
    }

    const data = await respuesta.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

export async function solicitarProductosAdministrador() {
  try {
    const peticion = await fetch('http://192.168.1.15/biotools/API/index.php/productos-solicitarAdministrador');

    if (!peticion.ok) throw new Error('Error al procesar la solicitud');

    return peticion.json();
    
  } catch (error) {
    console.error(error);
    return null;
  }
}
