<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$peticion = $conexion->query('SELECT * FROM productos');
$productos = [];

if ($peticion && $peticion->num_rows > 0) {
    while ($fila = $peticion->fetch_assoc()) {
        $productos[] = $fila;
    }

    echo json_encode($productos);
} else {
    echo json_encode([]);
}
?>
