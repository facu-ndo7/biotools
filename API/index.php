<?php
require 'configuracion/headers.php';
require 'configuracion/rutas.php';

$solicitud = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

if (isset($rutas[$solicitud])) {
    require $rutas[$solicitud];
} elseif (preg_match('#^/biotools/API/index.php/pedidos-actualizar/(\d+)#', $solicitud, $coincidencias)) {
    $_GET['pedido_id'] = $coincidencias[1];
    require 'controladores/pedidos/actualizaciones/actualizar_pedido.php';
} else {
    http_response_code(404);
    echo json_encode(['error' => $solicitud]);
}
?>