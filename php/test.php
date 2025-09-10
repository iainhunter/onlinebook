<?php 

require("common.php");
include ("ChromePhp.php");
ChromePhp::log("IloveRebecca!!!");

try {
	
// Create connection
$conn = new mysqli($host, $username, $password, $dbname);
// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Practice)
VALUES ('Testing', '0', '1', '1')";

if ($conn->query($sql) === TRUE) {
    echo "New record created successfully";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();

        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
		?>
