<?php
declare(strict_types=1);

use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Contracts\Console\Kernel;

header('Cache-Control: no-store');
header('Content-Type: text/plain; charset=UTF-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit;
}
$token = trim((string) file_get_contents('/var/lib/delivery-support/proxy-token'));
if ($token === '' || !hash_equals($token, $_SERVER['HTTP_X_DELIVERY_SUPPORT'] ?? '')) {
    http_response_code(403);
    exit;
}
$body = file_get_contents('php://input', false, null, 0, 64001);
$data = strlen($body) <= 64000 ? json_decode($body, true) : null;
$messages = $data['messages'] ?? null;
if (!is_array($messages) || !array_is_list($messages) || !$messages || count($messages) > 9 ||
    !preg_match('/^[a-f0-9]{64}$/D', $data['visitor'] ?? '')) {
    http_response_code(400);
    exit;
}
foreach ($messages as $message) {
    if (!is_array($message) || !in_array($message['role'] ?? '', ['user','assistant'], true) ||
        !is_string($message['content'] ?? null) || trim($message['content']) === '' || mb_strlen($message['content']) > 1500) {
        http_response_code(400);
        exit;
    }
}
if (end($messages)['role'] !== 'user') {
    http_response_code(400);
    exit;
}
require '/var/www/thedelivery.co.za/public_html/vendor/autoload.php';
$app = require '/var/www/thedelivery.co.za/public_html/bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
foreach (['support:visitor:' . $data['visitor'] => [12, 60], 'support:daily' => [2000, 86400]] as $bucket => [$limit, $seconds]) {
    if (RateLimiter::tooManyAttempts($bucket, $limit)) {
        header('Retry-After: ' . RateLimiter::availableIn($bucket));
        http_response_code(429);
        exit;
    }
    RateLimiter::hit($bucket, $seconds);
}
$key = env('OPENAI_API_KEY');
if (!$key) {
    http_response_code(503);
    exit;
}
$instructions = 'You are Noura, the South African shopping and account guide for The Delivery. Answer briefly in plain language. '
    . 'For local stock and delivery coverage direct shoppers to https://shop.thedelivery.co.za/ to enter their address. '
    . 'For stores use https://thedelivery.co.za/vendor/apply and for drivers use https://thedelivery.co.za/deliveryman/apply. '
    . 'For tracking, payment, cancellation or an account issue, open the order in the app or visit https://app.thedelivery.co.za/contact-us. '
    . 'Support email is hello@thedelivery.co.za. Use plain URLs from this list. You cannot view accounts or place orders. '
    . 'Do not ask for identity, payment or login details, or promise live stock, fees, refunds, work approval or arrival times.';
$request = curl_init('https://api.openai.com/v1/responses');
curl_setopt_array($request, [
    CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 4, CURLOPT_TIMEOUT => 22,
    CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $key, 'Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode([
        'model'=>'gpt-5.4-mini', 'store'=>false, 'instructions'=>$instructions,
        'input'=>array_map(fn($m)=>['role'=>$m['role'], 'content'=>$m['content']], $messages),
        'reasoning'=>['effort'=>'low'], 'max_output_tokens'=>450,
    ], JSON_THROW_ON_ERROR),
]);
$result = curl_exec($request);
$status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
$output = $status === 200 && is_string($result) ? json_decode($result, true) : [];
$text = '';
foreach ($output['output'] ?? [] as $item) {
    foreach ($item['content'] ?? [] as $part) {
        if (($part['type'] ?? null) === 'output_text') {
            $text .= $part['text'] ?? '';
        }
    }
}
if (trim($text) === '') {
    error_log('Delivery guide upstream status ' . $status);
    http_response_code(503);
    exit;
}
echo $text;
