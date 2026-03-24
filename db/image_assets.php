<?php
declare(strict_types=1);

require __DIR__ . '/image_asset_store.php';

header('Content-Type: application/json');

try {
    $database = getImageAssetDatabase();
    $statement = $database->query('SELECT name, image_source, extension_type FROM image_assets ORDER BY id ASC');
    $assets = [];

    while ($row = $statement->fetch(PDO::FETCH_ASSOC)) {
        $assets[$row['name']] = [
            'image_source' => $row['image_source'],
            'extension_type' => $row['extension_type'],
        ];
    }

    echo json_encode(['assets' => $assets], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
} catch (Throwable $exception) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Unable to load image assets.',
        'details' => $exception->getMessage(),
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
}