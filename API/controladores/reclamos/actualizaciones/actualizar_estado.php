<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['id']) || !isset($data['estado'])) {
    echo json_encode(['error' => 'Faltan parámetros']);
    exit;
}

$id = intval($data['id']);
$estado = $conexion->real_escape_string($data['estado']);

$sql = "UPDATE reclamos SET estado = '$estado' WHERE id = $id";

if ($conexion->query($sql) === TRUE) {
    echo json_encode(['success' => true, 'mensaje' => 'Estado actualizado correctamente']);
} else {
    echo json_encode(['error' => 'Error al actualizar: ' . $conexion->error]);
}

$conexion->close();
?>
