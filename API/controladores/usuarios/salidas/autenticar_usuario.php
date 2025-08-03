<?php
require 'configuracion/headers.php';

if (isset($_COOKIE['token'])) {
    echo json_encode([
        'token' => true
    ]);
} else {
    echo json_encode([
        'token' => false
    ]);
}

?>