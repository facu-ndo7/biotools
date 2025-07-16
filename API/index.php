<?php
require 'configuracion/headers.php';

$solicitud = $_SERVER['REQUEST_URI'];

if (strpos($solicitud, '/registrar') !== false) {
    require 'controladores/usuarios/registrar.php';
} else if (strpos($solicitud, '/agregar') !== false) {
    require 'controladores/productos/agregar.php';
} else if (strpos($solicitud, '/solicitar') !== false) {
    require 'controladores/productos/solicitar.php';
} else if (strpos($solicitud, '/pedidos') !== false) {
    require 'controladores/usuarios/pedidos.php';
} else if (strpos($solicitud, '/selector') !== false) {
    require 'controladores/productos/selector.php';
} else if (strpos($solicitud, '/colores') !== false) {
    require 'controladores/productos/colores.php';
}
?>