<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
error_reporting(E_ALL);
ini_set('display_errors', 1);

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['id'])) {
    http_response_code(400);
    echo json_encode(['error' => 'ID de producto no proporcionado.']);
    exit;
}

$producto_id = $data['id'];

try {
    $conexion->begin_transaction();

    // Eliminar colores asociados
    $consultaColores = $conexion->prepare("DELETE FROM colores WHERE producto_id = ?");
    $consultaColores->bind_param("i", $producto_id);
    $consultaColores->execute();

    $consultaPedidos = $conexion->prepare("DELETE FROM pedidos WHERE producto_id = ?");
    $consultaPedidos->bind_param("i", $producto_id);
    $consultaPedidos->execute();

    $consultaProducto = $conexion->prepare("DELETE FROM productos WHERE id = ?");
    $consultaProducto->bind_param("i", $producto_id);
    $consultaProducto->execute();

    $conexion->commit();

    http_response_code(200);
    echo json_encode(['mensaje' => true]);

} catch (Exception $e) {
    $conexion->rollback();
    http_response_code(500);
    echo json_encode(['error' => 'Error al eliminar el producto: ' . $e->getMessage()]);
}

?>
