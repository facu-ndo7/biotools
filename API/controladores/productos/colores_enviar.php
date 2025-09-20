<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

$peticion = $conexion->prepare('SELECT * FROM colores WHERE producto_id = ?');
$peticion->bind_param('i', $data['producto_id']);

$peticion->execute();
$resultado = $peticion->get_result();

$colores = [];
while ($fila = $resultado->fetch_assoc()) {
    $colores[] = $fila;
}

$peticion->close();
$conexion->close();

echo json_encode($colores);
?>
