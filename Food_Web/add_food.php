<?php
// add_food.php
session_start();
require 'db.php';
if (!isset($_SESSION['admin_id'])) { header('Location: admin_login.php'); exit; }

$name = $_POST['name'] ?? '';
$price = $_POST['price'] ?? 0;
$stock = $_POST['stock'] ?? 0;
$description = $_POST['description'] ?? '';

$imagePath = null;
if (!empty($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $u = $_FILES['image'];
    $ext = pathinfo($u['name'], PATHINFO_EXTENSION);
    $allowed = ['jpg','jpeg','png','gif','webp'];
    if (in_array(strtolower($ext), $allowed)) {
        $destDir = __DIR__ . '/uploads';
        if (!is_dir($destDir)) mkdir($destDir, 0755, true);
        $newName = uniqid('img_', true) . '.' . $ext;
        $dest = $destDir . '/' . $newName;
        if (move_uploaded_file($u['tmp_name'], $dest)) {
            $imagePath = 'uploads/' . $newName;
        }
    }
}

$stmt = $pdo->prepare("INSERT INTO foods (name, description, price, stock, image) VALUES (?, ?, ?, ?, ?)");
$stmt->execute([$name, $description, $price, $stock, $imagePath]);
header('Location: admin_panel.php');
exit;
