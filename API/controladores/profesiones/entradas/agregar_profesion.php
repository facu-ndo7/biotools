<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['nombre'])) {
    require 'configuracion/base_de_datos.php';

    $sql = "INSERT INTO profesiones (nombre) VALUES (?)";

    $peticion = $conexion->prepare($sql);
    $peticion->bind_param("s", $data['nombre']);

    if ($peticion->execute()) {
        echo json_encode(["mensaje" => "Profesión agregada correctamente."]);
    }else {
        echo json_encode(["error" => "Error al agregar la profesión."]);
    }
}
?>