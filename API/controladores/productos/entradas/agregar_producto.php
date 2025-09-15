<?php
require 'configuracion/headers.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data['productoFoto'])) {
    echo 'No se recibió la imagen';
    exit;
}

if (preg_match('/^data:image\/(\w+);base64,/', $data['productoFoto'], $tipo)) {
    $extension = strtolower($tipo[1]);
    $dataURL = substr($data['productoFoto'], strpos($data['productoFoto'], ',') + 1);
    $dataURL_binario = base64_decode($dataURL);

    if ($dataURL_binario === false) {
        http_response_code(400);
        echo "La imagen no se pudo decodificar";
        exit;
    }

    $carpeta = __DIR__ . '/imagenes/';
    if (!file_exists($carpeta)) {
        mkdir($carpeta, 0777, true);
    }

    $nombreArchivo = uniqid('producto_') . "." . $extension;
    $rutaArchivo = $carpeta . $nombreArchivo;
    $rutaRelativa = 'imagenes/' . $nombreArchivo;

    if (file_put_contents($rutaArchivo, $dataURL_binario) !== false) {
        require 'configuracion/base_de_datos.php';

        //TODO: guardando producto
        $profesiones = $data['profesionesRelacionadas'];
        $profesion_nombre = $profesiones[0];

        $stmt_profesion = $conexion->prepare('SELECT id FROM profesiones WHERE nombre = ?');

        $stmt_profesion->bind_param('s', $profesion_nombre);
        $stmt_profesion->execute();
        $stmt_profesion->bind_result($profesion_id);
        $stmt_profesion->fetch();
        $stmt_profesion->close();

        if (!$profesion_id) {
            echo "Profesión no encontrada: $profesion_nombre";
            exit;
        } else {
            echo 'Profesión encontrada: ' . $profesion_nombre . ' (ID: ' . $profesion_id . ")\n";
        }

        $sql = 'INSERT INTO productos (nombre, descripcion, precio, profesion, stock, imagen, clasificacion) VALUES (?, ?, ?, ?, ?, ?, ?)';

        $insercion = $conexion->prepare($sql);

        if (!$insercion) {
            die("Error al preparar la consulta: " . $conexion->error);
        }

        $insercion->bind_param(
            'ssdiiss',
            $data['productoNombre'],
            $data['productoDescripcion'],
            $data['productoPrecio'],
            $profesion_id,
            $data['productoStockTotal'],
            $rutaRelativa,
            $data['clasificaciones']
        );

        if (!$insercion) {
            die("Error al vincular los parámetros: " . $conexion->error);
        }

        if (!$insercion->execute()) {
            echo "Error al guardar el producto: " . $insercion->error;
        } else {
            echo "Producto guardado con exito";

            //TODO: guardando colores
            $producto_id = $conexion->insert_id;

            if (!empty($data['productoStockVariantes'])) {
                $sql_color = 'INSERT INTO colores (producto_id, color, cantidad) VALUES (?, ?, ?)';
                $insercion_colores = $conexion->prepare($sql_color);

                if (!$insercion_colores) {
                    die('Error al preparar la inserción de colores: ' . $conexion->error);
                }

                foreach ($data['productoStockVariantes'] as $variante) {
                    $color = $variante['color'];
                    $cantidad = $variante['cantidad'];

                    $insercion_colores->bind_param('isi', $producto_id, $color, $cantidad);

                    if ($insercion_colores->execute()) {
                        echo "Variante agregada: $color - $cantidad\n";
                    } else {
                        echo "Error al agregar variante '$color': " . $insercion_colores->error . "\n";
                    }
                }

                $insercion_colores->close();
            }
        }
    }
}
?>
