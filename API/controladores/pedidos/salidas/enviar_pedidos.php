<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$pedidos = [];

$sql = 'SELECT 
  pedidos.id, 
  usuarios.nombre AS usuario, 
  pedidos.estado AS estado, 
  pedidos.fecha AS fecha,
  productos.nombre AS producto,
  pedidos.cantidad AS cantidad,
  productos.precio * pedidos.cantidad AS total,
  usuarios.correo AS correo, 
  usuarios.telefono AS telefono 
FROM pedidos
JOIN usuarios ON pedidos.usuario_id = usuarios.id
JOIN productos ON pedidos.producto_id = productos.id
WHERE pedidos.estado = "pendiente"
'; 

$resultado = $conexion->query($sql);


if ($resultado->num_rows > 0) {
    while ($fila = $resultado->fetch_assoc()) {
        $pedidos[] = $fila;
    }

    echo json_encode($pedidos);
    
} else {
    echo json_encode([]);
}


?>