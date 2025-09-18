<?php
require 'configuracion/headers.php';
require 'controladores/pedidos/entradas/registrar_pedido.php';
require 'controladores/productos/actualizaciones/descontar_stock.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['carrito'], $data['datosCliente'])) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Datos incompletos']);
    exit;
}

$cliente = $data['datosCliente'];
$formaPago = $cliente['formaPago'] ?? 'tarjeta';

if ($formaPago === 'tarjeta') {
    if (!isset($data['token'], $data['transaction_amount'], $data['payer'])) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Faltan datos de tarjeta']);
        exit;
    }

    $access_token = "APP_USR-4562333845068205-090209-a860a159da59ece4f375d0883b5c5c83-302520975";
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Content-Type: application/json",
        "Authorization: Bearer $access_token",
        "X-Idempotency-Key: " . uniqid('', true)
    ]);
    curl_setopt($ch, CURLOPT_URL, "https://api.mercadopago.com/v1/payments");
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
        "token" => $data['token'],
        "transaction_amount" => $data['transaction_amount'],
        "installments" => $data['installments'],
        "payment_method_id" => $data['payment_method_id'],
        "issuer_id" => $data['issuer_id'],
        "payer" => [
            "email" => $data['payer']['email'],
            "identification" => [
                "type" => $data['payer']['identification']['type'],
                "number" => $data['payer']['identification']['number']
            ]
        ]
    ]));

    $response = curl_exec($ch);
    $http_status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($http_status >= 400 || !$response) {
        http_response_code($http_status ?: 500);
        echo json_encode(['status'=>'error','message'=>'Error en pago']);
        exit;
    }

    $json_response = json_decode($response, true);

    if ($json_response['status'] !== 'approved') {
        echo json_encode(['status'=>'error','message'=>'Pago no aprobado']);
        exit;
    }
}

try {
    foreach ($data['carrito'] as $producto) {
        $nombre_usuario = $cliente['nombre'] . " " . $cliente['apellido'];

        realizar_pedido(
            $nombre_usuario,
            $producto['producto_id'],
            $producto['color'],
            $producto['cantidad'],
            $cliente['pais'],
            $cliente['provincia'],
            $cliente['ciudad'],
            $cliente['direccion'],
            $cliente['cp'],
            $cliente['notas'],
            $cliente['telefono']
        );

        descontar_stock($producto['producto_id'], $producto['cantidad']);
    }    

    echo json_encode(['status'=>'ok','message'=>'Pedido registrado con forma de pago '.$formaPago]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
