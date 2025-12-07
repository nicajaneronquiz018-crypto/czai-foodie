<?php
// create_admin.php
require 'db.php';

// Change these to create your admin user or make a small html form to set them
$username = 'admin';
$password = 'password123'; // change this before running!

$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("INSERT INTO admins (username, password_hash) VALUES (?, ?)");
try {
    $stmt->execute([$username, $hash]);
    echo "Admin created: {$username}";
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
