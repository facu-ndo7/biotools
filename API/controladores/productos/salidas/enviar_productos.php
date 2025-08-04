<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$pagina = isset($_GET['pagina']) ? intval($_GET['pagina']) : 1;
$limite = isset($_GET['limite']) ? intval($_GET['limite']) : 8;
$offset = ($pagina - 1) * $limite;

$busqueda = isset($_GET['busqueda']) ? trim($_GET['busqueda']) : '';

if ($busqueda !== '') {
    $totalConsulta = $conexion->query("SELECT COUNT(*) as total FROM productos WHERE nombre LIKE '%$busqueda_sql%' AND productos.stock > 0");
} else {
    $totalConsulta = $conexion->query("SELECT COUNT(*) as total FROM productos WHERE productos.stock > 0");
}

$totalFila = $totalConsulta->fetch_assoc();
$totalProductos = intval($totalFila['total']);

if ($busqueda !== '') {
    $sql = "SELECT * FROM productos WHERE nombre LIKE '%$busqueda_sql%' AND productos.stock > 0 LIMIT $limite OFFSET $offset";
} else {
    $sql = "SELECT * FROM productos WHERE productos.stock > 0 LIMIT $limite OFFSET $offset";
}

$resultado = $conexion->query($sql);
$productos = [];

if ($resultado && $resultado->num_rows > 0) {
    while ($fila = $resultado->fetch_assoc()) {
        $productos[] = $fila;
    }
}

echo json_encode([
    "total" => $totalProductos,
    "productos" => $productos
]);

$conexion->close();
?>
