async function solicitarPedidos () {
        try {
            const solicitud = await fetch("http://192.168.1.15/biotools/API/index.php/pedidos-solicitar");

            if (!solicitud.ok) throw new Error('Error al procesar la solicitud');

            const pedidos = await solicitud.json();

            return pedidos;

        } catch (error) {
            console.error(error.message);
        }
    };

export default solicitarPedidos;