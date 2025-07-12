<?php
require 'configuracion/headers.php';
require 'configuracion/base_de_datos.php';

$data = json_decode(file_get_contents("php://input"), true);

$productoId = $data['producto'];

$sql = "SELECT * FROM productos WHERE productos.id = ?";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("i", $productoId); 
$stmt->execute();

$resultado = $stmt->get_result();


if ($resultado->num_rows > 0) {
    $fila = $resultado->fetch_assoc();
    echo json_encode($fila);
} else {
    echo "No hay resultados"; 
}

$stmt->close();
$conexion->close();
?>
