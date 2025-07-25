<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$sql = 'SELECT * FROM profesiones'; 
$peticion = $conexion->query($sql); 

$profesiones = [];

if ($peticion->num_rows > 0) {
    while ($fila = $peticion->fetch_assoc()) { 
        $profesiones[] = $fila; 
    }

    echo json_encode($profesiones);
} else {
    echo json_encode([]);
}
?>
