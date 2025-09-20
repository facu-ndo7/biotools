async function solicitarReclamos() {
    try {
        const solicitud = await fetch('http://192.168.1.15/biotools/API/index.php/reclamos-solicitar');

        if (!solicitud.ok) throw new Error ("Error al solicitar reclamos");

        const respuesta = await solicitud.json();

        return respuesta;
    } catch (error) {
        console.error(error.message);
    }
}

export default solicitarReclamos;