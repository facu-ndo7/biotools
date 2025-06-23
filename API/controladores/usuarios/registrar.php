<?php
require 'configuracion/headers.php';
require '../configuracion/base_de_datos.php';
require 'vendor/autoload.php';
require '../configuracion/clave.php';

use Firebase\JWT\JWT;

$data = json_decode(file_get_contents('php://input'), true);

$usuario = $data['usuario'];
$contrasena = $data['contrasena'];
$correo = $data['correo'];
$telefono = $data['telefono'];

$payload = [
    'usuario' => $usuario,
    'correo' => $correo,
];

$token = JWT::encode($payload, $clave, 'HS256');

echo json_encode(['token' => $token]);


?>