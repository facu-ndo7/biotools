<?php

function descontar_stock($producto_id, $cantidad) {
    require 'configuracion/base_de_datos.php';

    $peticion = $conexion->prepare('UPDATE productos SET stock = stock - ? WHERE productos.id = ?');
    $peticion->bind_param('ii', $cantidad, $producto_id);

    $peticion->execute();
};

?>