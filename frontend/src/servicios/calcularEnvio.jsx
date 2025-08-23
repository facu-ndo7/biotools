async function calcularEnvio(cp) {
    try {
        const pedido = await fetch("http://localhost:8080/API/index.php/envios", {
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify({ 
                "cp": cp 
            })
        });

        if (!pedido.ok) throw new Error("Error en la solicitud");

        const resultado = await pedido.json();
        return resultado;
    }
    catch (error) {
        console.error("Error al calcular el envío:", error);
    }
}