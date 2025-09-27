async function solicitarPedidos () {
        try {
            const solicitud = await fetch("https://www.biotools.store/API/index.php/pedidos-solicitar");

            if (!solicitud.ok) throw new Error('Error al procesar la solicitud');

            const pedidos = await solicitud.json();

            return pedidos;

        } catch (error) {
            console.error(error.message);
        }
    };

export default solicitarPedidos;