<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

$peticion = $conexion->prepare('UPDATE productos SET nombre = ?, descripcion = ?, precio = ? WHERE id = ?');
$peticion->bind_param('ssdi', $data['nombre_producto'], $data['descripcion_producto'], $data['precio_producto'], $data['producto_id']);

if ($peticion->execute()) {
    echo json_encode([
        'message' => 'Producto actualizado con exito'
    ]);
} else {
    echo json_encode([
        'error' => 'Error al actualizar producto'
    ]);
};
?>