<?php
/**
 * migrar_claves.php — Convierte las contraseñas en texto plano de la tabla
 * `usuario` a hashes bcrypt.
 *
 * Uso (solo por línea de comandos, NO desde el navegador):
 *   php app/tools/migrar_claves.php
 *
 * Es seguro ejecutarlo varias veces: las claves que ya son hash bcrypt
 * ($2y$ / $2b$) se omiten.
 */

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('Este script solo puede ejecutarse desde la línea de comandos.');
}

require_once __DIR__ . '/../model/conexion.php';

$conn->begin_transaction();

try {
    $result = $conn->query("SELECT id_usuario, clave FROM usuario");
    if (!$result) {
        throw new RuntimeException('No se pudo leer la tabla usuario: ' . $conn->error);
    }

    $actualizados = 0;
    $omitidos = 0;

    $stmt = $conn->prepare("UPDATE usuario SET clave = ? WHERE id_usuario = ?");
    if (!$stmt) {
        throw new RuntimeException('Error preparando UPDATE: ' . $conn->error);
    }

    while ($row = $result->fetch_assoc()) {
        $clave = (string) ($row['clave'] ?? '');

        if (str_starts_with($clave, '$2y$') || str_starts_with($clave, '$2b$')) {
            $omitidos++;
            continue;
        }

        if ($clave === '') {
            echo "Advertencia: el usuario {$row['id_usuario']} no tiene clave; se omite.\n";
            $omitidos++;
            continue;
        }

        $hash = password_hash($clave, PASSWORD_BCRYPT);
        $stmt->bind_param('ss', $hash, $row['id_usuario']);
        $stmt->execute();
        $actualizados++;
    }

    $stmt->close();
    $conn->commit();

    echo "Migración completada. Actualizados: {$actualizados}. Omitidos: {$omitidos}.\n";
} catch (Throwable $e) {
    $conn->rollback();
    fwrite(STDERR, 'Error: ' . $e->getMessage() . "\n");
    exit(1);
}
