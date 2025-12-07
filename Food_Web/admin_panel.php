<?php
// admin_panel.php
session_start();
require 'db.php';
if (!isset($_SESSION['admin_id'])) {
    header('Location: admin_login.php'); exit;
}

// fetch foods for listing
$stmt = $pdo->query("SELECT * FROM foods ORDER BY id DESC");
$foods = $stmt->fetchAll();
?>
<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Admin Panel</title>
<style>
  body{font-family:Arial,Helvetica,sans-serif;padding:20px;}
  .food{border:1px solid #ddd;padding:10px;margin-bottom:8px;}
</style>
</head>
<body>
  <h1>Admin Panel</h1>
  <p><a href="admin_logout.php">Logout</a></p>

  <h2>Add Food</h2>
  <form action="add_food.php" method="post" enctype="multipart/form-data">
    <label>Name: <input name="name" required></label><br>
    <label>Price: <input name="price" required type="number" step="0.01"></label><br>
    <label>Stock: <input name="stock" required type="number"></label><br>
    <label>Description:<br><textarea name="description"></textarea></label><br>
    <label>Image: <input type="file" name="image" accept="image/*"></label><br>
    <button type="submit">Add Food</button>
  </form>

  <h2>Existing Foods</h2>
  <?php foreach($foods as $f): ?>
    <div class="food">
      <strong><?=htmlspecialchars($f['name'])?></strong> — ₱<?=number_format($f['price'],2)?>
      <br>Stock: <?=$f['stock']?>
      <br><small><?=htmlspecialchars($f['description'])?></small>
      <br>
      <a href="edit_food.php?id=<?=$f['id']?>">Edit</a> |
      <a href="delete_food.php?id=<?=$f['id']?>" onclick="return confirm('Delete?')">Delete</a>
      <!-- Quick stock update -->
      <form style="display:inline" action="update_stock.php" method="post">
        <input type="hidden" name="id" value="<?=$f['id']?>">
        <input type="number" name="stock" value="<?=$f['stock']?>" style="width:70px">
        <button type="submit">Update Stock</button>
      </form>
    </div>
  <?php endforeach; ?>
</body>
</html>
