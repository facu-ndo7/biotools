<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$sql = 'SELECT * FROM productos';

$resultado = $conexion->query($sql);

$informacion = [];

if ($resultado->num_rows > 0) {
    while ($fila = $resultado->fetch_assoc()) {
        $informacion[] = $fila;
    }

    echo json_encode($informacion);
    
} else {
    echo "No hay resultados";
}


$conexion->close();
?>