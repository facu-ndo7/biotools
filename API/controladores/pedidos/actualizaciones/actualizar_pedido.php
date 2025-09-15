<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$pedido_id = $_GET['pedido_id']; 

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $entrada = json_decode(file_get_contents('php://input'), true);
    $nuevo_estado = $entrada['estado'];

    if ($pedido_id && $nuevo_estado) {
        $sql = "UPDATE pedidos SET pedidos.estado = ? WHERE pedidos.id = ?";
        $stmt = $conexion->prepare($sql);
        $stmt->bind_param("si", $nuevo_estado, $pedido_id);

        if ($stmt->execute()) {
            echo json_encode(['mensaje' => 'Estado actualizado']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Error al actualizar']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Datos incompletos']);
    }
}
?>
