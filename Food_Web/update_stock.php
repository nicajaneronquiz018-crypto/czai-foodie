<?php
// update_stock.php
session_start();
require 'db.php';
if (!isset($_SESSION['admin_id'])) { header('Location: admin_login.php'); exit; }

$id = $_POST['id'] ?? null;
$stock = $_POST['stock'] ?? null;
if ($id !== null && $stock !== null) {
    $stmt = $pdo->prepare("UPDATE foods SET stock = ? WHERE id = ?");
    $stmt->execute([(int)$stock, (int)$id]);
}
header('Location: admin_panel.php');
exit;
