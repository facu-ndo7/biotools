<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

if (isset($data['id'])) {
    $producto_id = $data['id'];

    $consultaColores = $conexion->prepare("DELETE FROM colores WHERE producto_id = ?");
    $consultaColores->bind_param("i", $producto_id);
    if ($consultaColores->execute()) {
        $consulta = $conexion->prepare("DELETE FROM productos WHERE productos.id = ?");
        $consulta->bind_param("i", $producto_id);

        if ($consulta->execute()) {
            http_response_code(200);
            echo json_encode(['mensaje' => 'Producto eliminado correctamente']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Error al eliminar el producto.']);
        }

        $consulta->close();
        $consultaColores->close();
    }
} else {
    http_response_code(400);
    echo json_encode(['error' => 'ID de producto no proporcionado.']);
}

?>