<?php
// delete_food.php
session_start();
require 'db.php';
if (!isset($_SESSION['admin_id'])) { header('Location: admin_login.php'); exit; }

$id = $_GET['id'] ?? null;
if ($id) {
    // optionally remove image file
    $stmt = $pdo->prepare("SELECT image FROM foods WHERE id=?");
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if ($row && $row['image']) {
        $path = __DIR__ . '/' . $row['image'];
        if (file_exists($path)) @unlink($path);
    }

    $stmt = $pdo->prepare("DELETE FROM foods WHERE id = ?");
    $stmt->execute([$id]);
}
header('Location: admin_panel.php');
exit;
