<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data) || empty($data)) {
    die('No se han enviado los datos requeridos');
}

require 'configuracion/base_de_datos.php';

$contrasena = password_hash($data['contrasena'], PASSWORD_DEFAULT);

$peticion = $conexion->prepare('INSERT INTO usuarios (nombre, contrasena, correo, telefono) VALUES (?, ?, ?, ?)');

$peticion->bind_param('ssss', $data['usuario'], $contrasena, $data['correo'], $data['telefono']);

if ($peticion->execute()) {
    echo json_encode([
        'estado' => 'loggeado con exito'
    ]);
} else {
    echo json_encode([]);
}
?>