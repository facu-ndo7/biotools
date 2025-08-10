<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'), true);

$peticion = $conexion->prepare('SELECT nombre, contrasena, rol, token FROM usuarios WHERE nombre = ?');
$peticion->bind_param('s', $data['usuario']);
$peticion->execute();
$resultado = $peticion->get_result();

if ($resultado->num_rows > 0) {
    $usuario = $resultado->fetch_assoc();

    if ($usuario['rol'] === 'administrador') {
        echo json_encode([
            'autenticacion' => true,
            'rol' => 'administrador'
        ]);

        exit();
    }

    if (password_verify($data['contrasena'], $usuario['contrasena'])){
        if ($usuario['token'] !== $_COOKIE['token']) {
            $token = bin2hex(random_bytes(32));
            setcookie('token', $token, time() + (86400 * 30), "/", "", false, true);

            $nuevo_token = $conexion->prepare('UPDATE usuarios SET token = ? WHERE nombre = ?');
            $nuevo_token->bind_param('ss', $token, $data['usuario']);
            $nuevo_token->execute();

            echo json_encode([
                'autenticacion' => true
            ]);
        } else {
            echo json_encode([
                'autenticacion' => true
            ]);
        }
    }
} else {
    echo json_encode([
        'autenticacion' => false
    ]);
}
?>
