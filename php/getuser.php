<!DOCTYPE html>
<html>
<head>

</head>
<body>

<?php
include 'ChromePhp.php';
require("../login/common.php");
	
	$data = $_GET['q1'];
	$chapternum = $_GET['q2'];
	
// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

if (!$conn) {
	die('Could not connect: ' . mysqli_error($conn));
}

$sql = "SELECT username, chapter, problem, solved FROM solvedProblems WHERE username = '" . $data . "' AND chapter = '" . $chapternum . "'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    // output data of each row
    while($row = $result->fetch_assoc()) {
        echo $row["username"]. " Chapter: " . $row["chapter"]. " - Problem: " . $row["problem"]. " - Solved: " . $row["solved"];
    }
} else {
    echo $sql . "0 results";
}

mysql_close($conn);

?>
</body>
</html>
