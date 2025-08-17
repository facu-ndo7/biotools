<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents('php://input'), true);

if (empty($data)) {
    die('No se ha enviado el usuario');
}

require 'configuracion/base_de_datos.php';

$peticion = $conexion->prepare('SELECT id, nombre, contrasena, rol, token FROM usuarios WHERE nombre = ?');
$peticion->bind_param('s', $data['usuario']);
$peticion->execute();
$resultado = $peticion->get_result();

if ($resultado->num_rows > 0) {
    $usuario = $resultado->fetch_assoc();

    if ($usuario['rol'] === 'administrador') {
        $conexion->close();

        echo json_encode([
            'autenticacion' => true,
            'rol' => 'administrador',
        ]);

        exit;
    }

    if (password_verify($data['contrasena'], $usuario['contrasena'])){
        if ($usuario['token'] !== $_COOKIE['token']) {
            $token = bin2hex(random_bytes(32));
            setcookie('token', $token, time() + (86400 * 30), "/", "", false, true);

            $nuevo_token = $conexion->prepare('UPDATE usuarios SET token = ? WHERE nombre = ?');
            $nuevo_token->bind_param('ss', $token, $data['usuario']);
            $nuevo_token->execute();

            $conexion->close();

            echo json_encode([
                'autenticacion' => true
            ]);
        } else {
            $conexion->close();

            echo json_encode([
                'autenticacion' => true
            ]);
        }
    }
} else {
    $conexion->close();
    echo json_encode([
        'autenticacion' => false
    ]);
}
?>
