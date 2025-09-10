<?php

// Include the database connection file (common.php)
require_once 'common.php';

// SQL query to retrieve all image data from the database
$sql = "SELECT image_name, image_path FROM images";

// Execute the query using PDO
try {
    $stmt = $db->prepare($sql);
    $stmt->execute();
    $images = $stmt->fetchAll();
} catch (PDOException $e) {
    die("Error retrieving images: " . $e->getMessage());
}

?>

<!DOCTYPE html>
<html>
<head>
    <title>Display Images</title>
    <style>
        .image-container {
            display: inline-block;
            margin: 10px;
            border: 1px solid #ccc;
            padding: 5px;
        }
        .image-container img {
            max-width: 200px;
            max-height: 200px;
        }
    </style>
</head>
<body>

<h1>Uploaded Images</h1>

<?php if (empty($images)): ?>
    <p>No images have been uploaded yet.</p>
<?php else: ?>
    <?php foreach ($images as $image): ?>
        <div class="image-container">
            <img src="<?php echo htmlspecialchars($image['image_path']); ?>" alt="<?php echo htmlspecialchars($image['image_name']); ?>">
            <p><?php echo htmlspecialchars($image['image_name']); ?></p>
        </div>
    <?php endforeach; ?>
<?php endif; ?>

</body>
</html>
