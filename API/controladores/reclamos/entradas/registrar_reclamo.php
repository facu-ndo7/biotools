<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents('php://input'), true);

require 'configuracion/base_de_datos.php';

$pedido = $conexion->prepare('INSERT INTO reclamos (usuario, correo, asunto, descripcion) VALUES (?, ?, ?, ?)');

$pedido->bind_param('ssss', $data['nombre'], $data['gmail'], $data['asunto'], $data['descripcion']);

if ($pedido->execute()) {
    $conexion->close();

    echo json_encode([
        "estado" => true
    ]);
} else {
    $conexion->close();
    echo json_encode([
        "estado" => false
    ]);
}
?>