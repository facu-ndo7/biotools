async function solicitarProfesiones() {
    try {
        const peticion = await fetch("http://localhost:8080/API/index.php/profesiones-solicitar");

        if (!peticion.ok) throw new Error("Error al solicitar las profesiones");

        const respuesta = peticion.json();

        return respuesta;
        
    } catch (error) {
        console.error(error.message);
    }
}

export default solicitarProfesiones;