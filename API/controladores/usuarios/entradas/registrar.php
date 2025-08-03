<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data) || empty($data)) {
    die('No se han enviado los datos requeridos');
}

if ($data['usuario'] === 'biomimetica' && $data['contrasena'] === 'biotools2025LYF') {
    echo json_encode([
        'estado' => 'loggeado con exito',
        'rol'    => 'admin'
    ]);

    exit;
}

require 'configuracion/base_de_datos.php';

$contrasena = password_hash($data['contrasena'], PASSWORD_DEFAULT);

$peticion = $conexion->prepare('INSERT INTO usuarios (nombre, contrasena, correo, telefono) VALUES (?, ?, ?, ?)');

$peticion->bind_param('ssss', $data['usuario'], $contrasena, $data['correo'], $data['telefono']);

if ($peticion->execute()) {
    $token = bin2hex(random_bytes(16));

    setcookie('token', $token, time() + (86400 * 30), "/", "", false, true);

    echo json_encode([
        'estado' => 'loggeado con exito',
        'rol'    => 'user'
    ]);
} else {
    echo json_encode([]);
}
?>