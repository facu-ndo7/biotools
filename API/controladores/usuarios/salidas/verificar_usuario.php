<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

$peticion = $conexion->prepare('SELECT * FROM usuarios WHERE usuarios.nombre = ? AND usuarios.contrasena = ?');

$contrasena = password_hash($data['contrasena'], PASSWORD_DEFAULT);

$peticion->bind_param('ss', $data['usuario'], $contrasena);

if ($peticion->execute() && $peticion->num_rows > 0) {
    echo json_encode([
        'autenticacion' => true
    ]);
} else {
    echo json_encode([]);
}
?>