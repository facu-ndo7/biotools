<?php
require 'configuracion/headers.php';

function realizar_pedido ($usuario, $producto_id, $color, $cantidad, $pais, $provincia, $ciudad, $direccion, $cp, $notas, $telefono) {
    require 'configuracion/base_de_datos.php';

    try {
        $pedido = $conexion->prepare('INSERT INTO pedidos (usuario, producto_id, color, cantidad, pais, provincia, ciudad, direccion, cp, notas, telefono) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');

        $pedido->bind_param('sisisssssss', $usuario, $producto_id, $color, $cantidad, $pais, $provincia, $ciudad, $direccion, $cp, $notas, $telefono);

        if (!$pedido->execute()) {
            throw new Exception('Error al insertar datos: ' . $conexion->error);
        }

        $pedido->close();
    } catch (Exception $error) {
        die("Error: " . $error->getMessage());
    } finally {
        $conexion->close();
    }
};
?>
