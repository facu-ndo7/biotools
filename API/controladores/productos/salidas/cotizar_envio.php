<?php
require '../../configuracion/headres.php';
require '../cotizar.php';
$data = json_decode(file_get_contents("php://input"), true);


$cotizacion = cotizar($data['cp']);

echo json_encode($cotizacion);
?>