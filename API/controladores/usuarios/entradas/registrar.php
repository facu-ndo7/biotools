<?php
require '../configuracion/headers.php';
require '../configuracion/base_de_datos.php';
require '../vendor/autoload.php';
require '../configuracion/clave.php';

use Firebase\JWT\JWT;

$data = json_decode(file_get_contents('php://input'), true);

$usuario = $data['usuario'] ?? null;
$contrasena = $data['contrasena'] ?? null;
$correo = $data['correo'] ?? null;
$telefono = $data['telefono'] ?? null;

$payload = [
    'usuario' => $usuario,
    'correo' => $correo,
];

try {
    $token = JWT::encode($payload, $clave, 'HS256');
    echo json_encode(['token' => $token]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error al crear token: ' . $e->getMessage()]);
}

?>
