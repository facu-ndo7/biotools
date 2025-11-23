<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$pedidos = [];

$sql = 'SELECT 
            pedidos.id,
            pedidos.usuario,
            pedidos.estado,
            pedidos.fecha,
            pedidos.cantidad AS cantidad,
            pedidos.telefono AS telefono,
            (productos.precio * pedidos.cantidad) AS total,
            productos.nombre AS producto
        FROM pedidos
        JOIN productos
        ON productos.id = pedidos.producto_id
        WHERE pedidos.estado = "pendiente"';

$resultado = $conexion->query($sql);

if ($resultado) {
    while ($fila = $resultado->fetch_assoc()) {
        $pedidos[] = $fila;
    }
    $conexion->close();
    echo json_encode($pedidos);
} else {
    http_response_code(500);
    $conexion->close();
    echo json_encode([
        'error' => true,
        'message' => $conexion->error
    ]);
}
?>
