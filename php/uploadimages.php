<?php
// Include the database connection file (common.php)
require_once 'common.php';

// Define the secret token (make it something unique and hard to guess)
$secret_token = "your_secret_token"; // Change this to a strong, unique value

// Directory where uploaded images will be stored (make sure it exists and is writable)
$target_dir = "uploads/";

// Initialize an array to store messages
$messages = [];

// Check if the uploads directory is writable
if (!is_writable($target_dir)) {
    $messages[] = "Error: The uploads directory ($target_dir) is not writable. Please check the directory permissions.";
    // You might want to stop further processing here if the directory is not writable
    // because uploads will definitely fail.
    // die(); // Uncomment this line if you want to stop execution immediately
}

// Check for the hidden input field
if (isset($_POST['upload_token']) && $_POST['upload_token'] == $secret_token) {
    // Token is valid, continue processing the upload
    // Check if the form was submitted
    if ($_SERVER["REQUEST_METHOD"] == "POST") {

        // Check if files were uploaded
        if (isset($_FILES["filesToUpload"]) && !empty($_FILES["filesToUpload"]["name"][0])) {

            $total_files = count($_FILES["filesToUpload"]["name"]);

            for ($i = 0; $i < $total_files; $i++) {

                $file_name = basename($_FILES["filesToUpload"]["name"][$i]);
                $target_file = $target_dir . $file_name;
                $file_type = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));
                $temp_file = $_FILES["filesToUpload"]["tmp_name"][$i];
                $file_size = $_FILES["filesToUpload"]["size"][$i];
                $uploadOk = 1;
                $error_message = "";

                // Check if file is an actual image
                $check = getimagesize($temp_file);
                if ($check === false) {
                    $error_message .= "File is not an image. ";
                    $uploadOk = 0;
                }

                // Check if file already exists
                if (file_exists($target_file)) {
                    $error_message .= "Sorry, file already exists. ";
                    $uploadOk = 0;
                }

                // Check file size (adjust as needed)
                if ($file_size > 5000000) { // 5MB limit
                    $error_message .= "Sorry, your file is too large. ";
                    $uploadOk = 0;
                }

                // Allow certain file formats
                $allowed_formats = array("jpg", "jpeg", "png", "gif");
                if (!in_array($file_type, $allowed_formats)) {
                    $error_message .= "Sorry, only JPG, JPEG, PNG & GIF files are allowed. ";
                    $uploadOk = 0;
                }

                // Check if $uploadOk is set to 0 by an error
                if ($uploadOk == 0) {
                    $messages[] = "Sorry, your file " . $file_name . " was not uploaded. Errors: " . $error_message;
                // if everything is ok, try to upload file
                } else {
                    if (move_uploaded_file($temp_file, $target_file)) {
                        // File uploaded successfully, now insert into database

                        // Escape the file name to prevent SQL injection
                        $escaped_file_name = $db->quote($file_name);

                        // SQL query to insert image data (adjust table and column names as needed)
                        $sql = "INSERT INTO images (image_name, image_path) VALUES ($escaped_file_name, :target_file)";
                        $stmt = $db->prepare($sql);
                        $stmt->bindParam(':target_file', $target_file);

                        if ($stmt->execute()) {
                            $messages[] = "The file " . $file_name . " has been uploaded and saved in the database.";
                        } else {
                            $messages[] = "Error: " . $sql . "<br>" . $stmt->errorInfo()[2];
                        }
                    } else {
                        $messages[] = "Sorry, there was an error uploading your file " . $file_name . ".";
                    }
                }
            }
        } else {
            $messages[] = "No files were selected for upload.";
        }
    }
} else {
    // Token is invalid or not set, reject the upload
    $messages[] = "Error: Invalid request. Uploads must be made through the upload form.";
    // You might want to stop further processing here
    // die(); // Uncomment this line if you want to stop execution immediately
}

?>
<!DOCTYPE html>
<html>
<head>
    <title>Upload Results</title>
</head>
<body>
    <?php
        // Display messages
        foreach ($messages as $message) {
            echo "<p>" . $message . "</p>";
        }
    ?>
</body>
</html>
