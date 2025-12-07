<?php
// fetch_foods.php
require 'db.php';
header('Content-Type: application/json');

$stmt = $pdo->query("SELECT id, name, description, price, stock, image FROM foods ORDER BY id DESC");
$rows = $stmt->fetchAll();

echo json_encode($rows);
