<?php
function descontar_stock($producto_id, $cantidad) {
    require 'configuracion/base_de_datos.php';

    try {
        $peticion = $conexion->prepare('UPDATE productos SET stock = stock - ? WHERE productos.id = ?');
        $peticion->bind_param('ii', $cantidad, $producto_id);
        
        if (!$peticion->execute()) {
            throw new Exception("Error al descontar stock: " . $conexion->error);
        }

        $peticion->close();
    } catch (Exception $e) {
        die('Error al ejecutar la funcion: ' . $e-getMessage());
    } finally {
        $conexion->close();
    }
};

?>