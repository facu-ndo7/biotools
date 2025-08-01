<?php
require 'configuracion/headers.php';
require 'controladores/productos/actualizaciones/descontar_stock.php';

$data = json_decode(file_get_contents('php://input'), true);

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

if (curl_errno($ch)) {
    http_response_code(500);
    echo json_encode([
        'error' => true,
        'message' => curl_error($ch)
    ]);
    curl_close($ch);
    exit;
}

$http_status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$json = json_decode($response, true);
if (json_last_error() !== JSON_ERROR_NONE) {

    header('Content-Type: text/plain');
    http_response_code(500);
    echo "Error al parsear JSON de MercadoPago:\n\n";
    echo $response;
    exit;
}

if ($http_status >= 400) {
    http_response_code($http_status);
    header('Content-Type: application/json');
    echo $response;
    exit;
}

header('Content-Type: application/json');
http_response_code($http_status);
echo $response;


descontar_stock($data['producto_id'], $data['cantidad']);