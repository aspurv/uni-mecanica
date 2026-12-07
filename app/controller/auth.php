<?php
/**
 * auth.php — Session guard
 * Include this at the top of every protected view.
 * Redirects unauthenticated requests to the login page.
 */
if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', '1');
    ini_set('session.use_strict_mode', '1');
    session_start();
}

if (!isset($_SESSION['usuario_id'])) {
    header('Location: /index.php');
    exit;
}
