<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents("php://input"), true);


if (!$data || !isset($data['productoFoto'])) {
    echo 'No se recibió la imagen';
    exit;
}

if (preg_match('/^data:image\/(\w+);base64,/', $data['productoFoto'], $tipo)) { //Condicion para expresiones regulares
    $extension = strtolower($tipo[1]); //convierto el resultado a minúsculas

    $dataURL = substr($data['productoFoto'], strpos($data['productoFoto'], ',') + 1); //Separo el encabezado del Data URL
    $dataURL_binario = base64_decode($dataURL); 

    if ($dataURL_binario === false) {
        http_response_code(400);
        echo "La imagen no se pudo decodificar";
        exit;
    }

    $carpeta = __DIR__ . '/imagenes/';

    if (!file_exists($carpeta)) { //Verifico que exista la carpeta /imagenes/
        mkdir($carpeta, 0777, true);
        echo 'Se creó la carpeta ' . $carpeta;
    }

    $nombreArchivo = uniqid('producto_') . "." . $extension; //Genero un nombre único para la imagen

    $rutaArchivo = $carpeta . $nombreArchivo;

    if (file_put_contents($rutaArchivo, $dataURL_binario) !== false) {
        require 'configuracion/base_de_datos.php';
        echo ' facu sos un genio total';

        $rutaRelativa = 'imagenes/' . $nombreArchivo;

        $sql = 'INSERT INTO productos (producto, precio, cantidad, imagen, descripcion) VALUES (?, ?, ?, ?, ?)';

        $insercion = $conexion->prepare($sql);

        if (!$insercion) {
            die("Error al preparar la consulta: " . $conexion->error);
        }

        $insercion->bind_param('sdiss', $data['productoNombre'], $data['productoPrecio'], $data['productoCantidad'], $rutaRelativa, $data['productoDescripcion']);

        if ($insercion->execute()) {
            echo 'Se han ingresado a la base de datos: ';
            echo $data['productoNombre'];
            echo $data['productoPrecio'];
            echo $data['productoCantidad'];
            echo $rutaRelativa;
            echo $data['productoDescripcion'];
        }

        $insercion->close();
        $conexion->close();

        
    } else {
        echo ' amigo te equivocaste';
        $insercion->close();
        $conexion->close();
    }
}
?>