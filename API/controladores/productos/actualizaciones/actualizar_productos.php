<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

// 1️⃣ Actualizar el producto
$peticion = $conexion->prepare('UPDATE productos SET nombre = ?, descripcion = ?, precio = ? WHERE id = ?');
$peticion->bind_param(
    'ssdi',
    $data['nombre_producto'],
    $data['descripcion_producto'],
    $data['precio_producto'],
    $data['producto_id']
);
$peticion->execute();
$peticion->close();
if(isset($data['colores']) && is_array($data['colores'])) {
    $peticion_colores = $conexion->prepare('UPDATE colores SET color = ?, cantidad = ? WHERE id = ? AND producto_id = ?');

    foreach($data['colores'] as $color) {
        $nombre = $color['nombre'];
        $cantidad = intval($color['cantidad']);
        $color_id = intval($color['id']);
        $producto_id = $data['producto_id'];

        $peticion_colores->bind_param('siii', $nombre, $cantidad, $color_id, $producto_id);
        $peticion_colores->execute();
    }

    $peticion_colores->close();
}

echo json_encode([
    'message' => 'Producto y colores actualizados con éxito'
]);
?>
