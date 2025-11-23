<?php
require 'configuracion/headers.php';

$uploadDir = "/var/www/html/biotools/API/controladores/recetarios/";

// Debug: verificar carpeta
if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

$log = fopen("log.txt", "a");

fwrite($log, "---- NUEVO INTENTO ----\n");

// Debug: ver si llegó el archivo
if (!isset($_FILES["pdf"])) {
    fwrite($log, "ERROR: No llegó \$_FILES[pdf]\n");
    echo json_encode(["error" => "No llegó el archivo"]);
    exit;
}

fwrite($log, "Archivo recibido:\n");
fwrite($log, print_r($_FILES["pdf"], true));

// Nombre final
$nombreArchivo = time() . "-" . $_FILES["pdf"]["name"];
$rutaDestino = $uploadDir . $nombreArchivo;

fwrite($log, "Guardando en: $rutaDestino\n");

// Intentar mover archivo
if (move_uploaded_file($_FILES["pdf"]["tmp_name"], $rutaDestino)) {
    fwrite($log, "OK: Archivo guardado\n");
    echo json_encode([
        "ok" => true,
        "url" => "http://192.168.1.25/biotools/API/controladores/recetarios/" . $nombreArchivo
    ]);
} else {
    fwrite($log, "ERROR: No se pudo guardar. Revisar permisos o ruta.\n");
    echo json_encode(["error" => "No se pudo guardar"]);
}

fclose($log);
