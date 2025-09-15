<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data) || empty($data)) {
    die('No se han enviado los datos requeridos');
}

$captcha = $data['tokenCAPTCHA'];
$secretKey = "6LcqZKArAAAAANznM2vdyvpLsua-t132YlgiTUiD";

$response = file_get_contents("https://www.google.com/recaptcha/api/siteverify?secret={$secretKey}&response={$captcha}");

$responseKeys = json_decode($response, true);

if (intval($responseKeys["success"]) !== 1) {
    echo json_encode(["error" => "Captcha inválido"]);
    exit;
}

require 'configuracion/base_de_datos.php';

$contrasena = password_hash($data['contrasena'], PASSWORD_DEFAULT);
$token = bin2hex(random_bytes(16));

$peticion = $conexion->prepare('INSERT INTO usuarios (nombre, contrasena, correo, telefono, token) VALUES (?, ?, ?, ?, ?)');

$peticion->bind_param('sssss', $data['usuario'], $contrasena, $data['correo'], $data['telefono'], $token);

if ($peticion->execute()) {

    $conexion->close();
    
    setcookie('token', $token, time() + (86400 * 30), "/", "", false, true);
    echo json_encode([
        'estado' => 'loggeado con exito',
    ]);
} else {
    $conexion->close();
    echo json_encode([]);
}
?>