<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents('php://input'));
$sql = 'SELECT * FROM pedidos';

?>