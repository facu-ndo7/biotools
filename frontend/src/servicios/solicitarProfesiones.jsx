async function solicitarProfesiones() {
    try {
        const peticion = await fetch("http://192.168.1.25/biotools/API/index.php/profesiones-solicitar");

        if (!peticion.ok) throw new Error("Error al solicitar las profesiones");

        const respuesta = await peticion.json();

        return respuesta;
        
    } catch (error) {
        console.error("Error al solicitar los productos: ", 
            error.type,
            error.message
        );
    }
}

export default solicitarProfesiones;