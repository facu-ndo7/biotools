<?php
require __DIR__ . '/headers.php';
$servidor = 'localhost';
$usuario = 'facu';
$contrasena = 'kakakakakakaka';
$baseDatos = 'base_de_datos';

$conexion = mysqli_connect($servidor, $usuario, $contrasena, $baseDatos);

if (!$conexion) {
    die("Error de conexión: " . mysqli_connect_error());
}
?>