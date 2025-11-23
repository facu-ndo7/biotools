<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$datos = json_decode(file_get_contents("php://input"), true);

if (!isset($datos['id'])) {
    echo json_encode(['success' => false, 'message' => 'ID no recibido']);
    exit;
}

$stmt = $conexion->prepare("DELETE FROM profesiones WHERE id = ?");
$stmt->bind_param("i", $datos['id']);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Profesión eliminada correctamente']);
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo eliminar la profesión']);
}

$stmt->close();
$conexion->close();
?>