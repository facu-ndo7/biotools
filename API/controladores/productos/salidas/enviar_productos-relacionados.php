<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

$productos_relacionados = [];

$peticion = $conexion->prepare('SELECT * FROM productos WHERE productos.profesion = ? AND productos.id != ?');
$peticion->bind_param('ii', $data['profesion'], $data['producto_id']);

if ($peticion->execute()) {
    $resultado = $peticion->get_result();

    if ($resultado->num_rows > 0) {
        while ($fila = $resultado->fetch_assoc()) {
            $productos_relacionados[] = $fila;
        }

        echo json_encode($productos_relacionados);
    } else {
        echo json_encode([]);
    }
} else {
    http_response_code(500);
    echo json_encode('Error en la consulta');
}
?>