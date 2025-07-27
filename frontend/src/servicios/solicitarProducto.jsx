export async function solicitarProductos() { 
    try {
        const respuesta = await fetch("http://localhost:8080/API/index.php/productos-solicitar");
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
