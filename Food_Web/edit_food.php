<?php
// edit_food.php
session_start();
require 'db.php';
if (!isset($_SESSION['admin_id'])) { header('Location: admin_login.php'); exit; }

$id = $_GET['id'] ?? null;
if (!$id) { header('Location: admin_panel.php'); exit; }

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // process update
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

    if ($imagePath) {
        $stmt = $pdo->prepare("UPDATE foods SET name=?, description=?, price=?, stock=?, image=? WHERE id=?");
        $stmt->execute([$name, $description, $price, $stock, $imagePath, $id]);
    } else {
        $stmt = $pdo->prepare("UPDATE foods SET name=?, description=?, price=?, stock=? WHERE id=?");
        $stmt->execute([$name, $description, $price, $stock, $id]);
    }

    header('Location: admin_panel.php');
    exit;
}

// GET: show form
$stmt = $pdo->prepare("SELECT * FROM foods WHERE id = ?");
$stmt->execute([$id]);
$f = $stmt->fetch();
if (!$f) { echo "Not found"; exit; }
?>
<!doctype html>
<html><head><meta charset="utf-8"><title>Edit</title></head><body>
<h2>Edit Food</h2>
<form method="post" enctype="multipart/form-data">
  <label>Name: <input name="name" value="<?=htmlspecialchars($f['name'])?>" required></label><br>
  <label>Price: <input name="price" value="<?=htmlspecialchars($f['price'])?>" required type="number" step="0.01"></label><br>
  <label>Stock: <input name="stock" value="<?=htmlspecialchars($f['stock'])?>" required type="number"></label><br>
  <label>Description:<br><textarea name="description"><?=htmlspecialchars($f['description'])?></textarea></label><br>
  <label>Image: <input type="file" name="image" accept="image/*"></label><br>
  <?php if($f['image']): ?><img src="<?=htmlspecialchars($f['image'])?>" style="max-width:150px"><br><?php endif;?>
  <button type="submit">Save</button>
</form>
</body></html>
