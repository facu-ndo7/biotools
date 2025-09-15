<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id'])) {
    http_response_code(400);
    die("Error: ID de producto no proporcionado");
}

require 'configuracion/base_de_datos.php';

$sql = 'SELECT color, cantidad FROM colores WHERE producto_id = ? AND cantidad > 0';

$solicitud = $conexion->prepare($sql);

if (!$solicitud) {
    http_response_code(500);
    $conexion->close();
    die("Error en la preparación de la consulta");
}

$solicitud->bind_param('i', $data['id']);

if (!$solicitud->execute()) {
    $conexion->close();
    http_response_code(500);
    die("Error al ejecutar la consulta");
}

$resultado = $solicitud->get_result();

$colores = [];

while ($fila = $resultado->fetch_assoc()) {
    $colores[] = $fila;
}

$solicitud->close();
$conexion->close();

echo json_encode($colores);

?>
