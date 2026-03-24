<?php
declare(strict_types=1);

require __DIR__ . '/db_config.php';

function createImageAssetServerConnection(): PDO
{
    $config = getImageAssetDbConfig();
    $dsn = sprintf(
        'mysql:host=%s;port=%d;charset=%s',
        $config['host'],
        $config['port'],
        $config['charset']
    );

    $database = new PDO($dsn, $config['username'], $config['password']);
    $database->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $database->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    return $database;
}

function createImageAssetDatabaseConnection(): PDO
{
    $config = getImageAssetDbConfig();
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=%s',
        $config['host'],
        $config['port'],
        $config['database'],
        $config['charset']
    );

    $database = new PDO($dsn, $config['username'], $config['password']);
    $database->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $database->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    return $database;
}

function runSqlFile(PDO $connection, string $sqlFilePath): void
{
    if (!is_file($sqlFilePath)) {
        throw new RuntimeException('SQL schema file not found: ' . $sqlFilePath);
    }

    $lines = file($sqlFilePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        throw new RuntimeException('Unable to read SQL schema file.');
    }

    $statement = '';

    foreach ($lines as $line) {
        $trimmedLine = trim($line);
        if ($trimmedLine === '' || strpos($trimmedLine, '--') === 0) {
            continue;
        }

        $statement .= $line . PHP_EOL;

        if (substr(rtrim($trimmedLine), -1) === ';') {
            $connection->exec($statement);
            $statement = '';
        }
    }

    if (trim($statement) !== '') {
        $connection->exec($statement);
    }
}

function initializeImageAssetDatabase(): void
{
    static $initialized = false;

    if ($initialized) {
        return;
    }

    $serverConnection = createImageAssetServerConnection();
    runSqlFile($serverConnection, __DIR__ . '/image_assets.sql');
    $initialized = true;
}

function getImageAssetDatabase(): PDO
{
    initializeImageAssetDatabase();

    return createImageAssetDatabaseConnection();
}