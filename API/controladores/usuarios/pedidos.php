<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$sql = '
    SELECT 
        pedidos.id AS pedido_id,
        pedidos.fecha,
        pedidos.estado,
        pedidos.cantidad,
        pedidos.color,
        usuarios.nombre AS cliente,
        productos.producto,
        productos.precio,
        (pedidos.cantidad * productos.precio) AS total
    FROM pedidos
    INNER JOIN usuarios ON pedidos.usuario_id = usuarios.id
    INNER JOIN productos ON pedidos.producto_id = productos.id
';

$resultado = $conexion->query($sql);

$pedidos = [];

if ($resultado) {
    while ($fila = $resultado->fetch_assoc()) {
        $pedidos[] = $fila;
    }
}

echo json_encode($pedidos);
?>
