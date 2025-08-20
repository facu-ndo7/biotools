<?php
require 'configuracion/headers.php';
require 'controladores/pedidos/entradas/registrar_pedido.php';
require 'controladores/productos/actualizaciones/descontar_stock.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['token'], $data['transaction_amount'], $data['payer'])) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Datos incompletos']);
    exit;
}

$access_token = "TEST-4191346964979262-072816-9fe5a6cedae570ab234fb0bedb390a79-1427052693";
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
if ($json_response['status'] === 'approved') {
    try {
        $nombre_usuario = $data['nombre'] . " " . $data['apellido'];
        realizar_pedido(
            $nombre_usuario,
            $data['producto_id'],
            $data['color'],
            $data['cantidad'],
            $data['pais'],
            $data['provincia'],
            $data['ciudad'],
            $data['direccion'],
            $data['cp'],
            $data['notas'],
            $data['telefono']
        );
        descontar_stock($data['producto_id'], $data['cantidad']);
        echo json_encode(['status'=>'approved','message'=>'Pago y pedido registrados']);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
    }
} else {
    echo json_encode(['status'=>'error','message'=>'Pago no aprobado']);
}
