<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$reclamos = [];

$sql = 'SELECT * FROM reclamos WHERE reclamos.estado = "pendiente"';
$resultado = $conexion->query($sql);

if ($resultado) {
    if ($resultado->num_rows > 0) {
        while ($fila = $resultado->fetch_assoc()) {
            $reclamos[] = $fila;
        }
    }
    $conexion->close();
    echo json_encode($reclamos);
} else {
    http_response_code(500);
    $conexion->close();
    echo json_encode([
        'error' => true,
        'message' => $conexion->error
    ]);
}
?>
