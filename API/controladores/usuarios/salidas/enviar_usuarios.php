<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$sql = 'SELECT * FROM usuarios WHERE usuarios.rol != "administrador" ORDER BY usuarios.nombre ASC';

$pedido = $conexion->query($sql);

if ($pedido->num_rows > 0) {
    $usuarios = [];
    while ($fila = $pedido->fetch_assoc()) {
        $usuarios[] = $fila;
    }
    $conexion->close();
    echo json_encode($usuarios);
} else {
    $conexion->close();
    echo json_encode([]);
}
?>