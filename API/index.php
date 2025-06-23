<?php
require 'configuracion/headers.php';

$solicitud = $_SERVER['REQUEST_URI'];

if (strpos($solicitud, '/registrar') !== false){
    require('controladores/usuarios/registrar.php');
};
?>