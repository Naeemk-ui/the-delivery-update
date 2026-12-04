<?php

declare(strict_types=1);

// Run from the Delivery Laravel installation as the web service account.
// One fixed creative brief per week. The last successful banner stays available.
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

$root = getcwd();
require $root . '/vendor/autoload.php';
$environment = Dotenv\Dotenv::createImmutable($root);
$environment->safeLoad();
$destination = $root . '/public/assets/campaigns/market-weekly.webp';
$stateDir = '/var/lib/delivery-campaign';
$lock = fopen($stateDir . '/refresh.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
    exit(1);
}
$today = new DateTimeImmutable('now', new DateTimeZone('Africa/Johannesburg'));
$week = $today->format('o-W');
$lastAttempt = $stateDir . '/last-attempt';
if (is_file($lastAttempt) && trim(file_get_contents($lastAttempt)) === $week) {
    echo "Weekly campaign already attempted.\n";
    exit;
}
$themes = [
    'a paper shopping bag, naartjies, fresh bread and a kitchen towel on a warm apricot counter',
    'two unbranded paperback books, a colourful notebook, a pencil case and a small parcel on a sage green table',
    'a kraft takeaway box with a toasted sandwich, ripe tomatoes and a lime on a muted terracotta counter',
    'a bunch of bright local flowers in brown paper, a blank card and a wrapped gift on a pale blue tabletop',
];
$theme = $themes[((int) $today->format('W') - 1) % count($themes)];
$prompt = "Landscape editorial still life for a South African local shopping marketplace: " . $theme .
    '. Warm natural window light, tangible textures, restrained composition centred for flexible cropping. ' .
    'Show only the objects in this description. No text, prices, logos, labels, promotional claims or people.';
$key = $_ENV['OPENAI_API_KEY'] ?? getenv('OPENAI_API_KEY');
if (!$key || !is_dir(dirname($destination)) || !is_writable(dirname($destination))) {
    throw new RuntimeException('Check the campaign destination and the server credential.');
}
$payload = json_encode([
    'model' => 'gpt-image-2', 'prompt' => $prompt, 'n' => 1,
    'size' => '1536x1024', 'quality' => 'medium', 'output_format' => 'webp',
    'output_compression' => 75,
], JSON_THROW_ON_ERROR);
if (file_put_contents($lastAttempt, $week, LOCK_EX) === false) {
    throw new RuntimeException('Unable to record the weekly generation attempt.');
}
$request = curl_init('https://api.openai.com/v1/images/generations');
curl_setopt_array($request, [
    CURLOPT_POST => true, CURLOPT_POSTFIELDS => $payload, CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10, CURLOPT_TIMEOUT => 180,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Authorization: Bearer ' . $key],
]);
$response = curl_exec($request);
$status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
if ($response === false || $status !== 200) {
    throw new RuntimeException("Campaign generation failed (HTTP $status). Previous banner retained.");
}
$data = json_decode($response, true, 16, JSON_THROW_ON_ERROR);
$bytes = base64_decode($data['data'][0]['b64_json'] ?? '', true);
$info = $bytes ? getimagesizefromstring($bytes) : false;
if (!$info || $info['mime'] !== 'image/webp' || $info[0] !== 1536 || $info[1] !== 1024) {
    throw new RuntimeException('Unexpected image response.');
}
$image = imagecreatefromstring($bytes);
$scaled = $image ? imagescale($image, 960, 640, IMG_BICUBIC_FIXED) : false;
$temp = tempnam(dirname($destination), '.weekly-');
try {
    if (!$scaled || !$temp || !imagewebp($scaled, $temp, 78) || filesize($temp) < 1000 ||
        filesize($temp) > 250000 || !chmod($temp, 0644) || !rename($temp, $destination)) {
        throw new RuntimeException('Campaign could not be saved. Previous banner retained.');
    }
    echo "Published weekly artwork for $week.\n";
} finally {
    if ($temp && is_file($temp)) {
        unlink($temp);
    }
}
