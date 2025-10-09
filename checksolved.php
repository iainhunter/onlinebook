<?php

require("../login/common.php");
require("../ChromePhp.php");

// Check if the user is logged in, redirect to login page if not
if(empty($_SESSION['user'])) {
    header("Location: ../login/login.php");
    die("Redirecting to login.php");
}

// Sanitize user input
$chapternum = (int)$_GET['q1'];
$problemnum = (int)$_GET['q2'];

// Connect to the database using prepared statements
$conn = mysqli_connect($host, $username, $password, $dbname);
if (!$conn) {
    die('Could not connect: ' . mysqli_error($conn));
}

$sql = "SELECT Times_Solved FROM Users_Practice WHERE User_ID = ? AND Chapter = ? AND Problem = ?";
$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, "iii", $_SESSION['user']['User_ID'], $chapternum, $problemnum);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

if ($result->num_rows > 0) {
    $row = mysqli_fetch_assoc($result);
    $new_solves = $row["Times_Solved"] + 1;

    // Update the user's practice record with the new number of times solved
    $sql = "UPDATE Users_Practice SET Times_Solved = ? WHERE User_ID = ? AND Chapter = ? AND Problem = ?";
    $stmt = mysqli_prepare($conn, $sql);
    mysqli_stmt_bind_param($stmt, "isii", $new_solves, $_SESSION['user']['User_ID'], $chapternum, $problemnum);
    mysqli_stmt_execute($stmt);
    echo $new_solves;
} else {
    // Insert a new practice record for the user
    $sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem) VALUES (?, 1, ?, ?)";
    $stmt = mysqli_prepare($conn, $sql);
    mysqli_stmt_bind_param($stmt, "iii", $_SESSION['user']['User_ID'], $chapternum, $problemnum);
    mysqli_stmt_execute($stmt);
    echo 1;
}

mysqli_close($conn);

?>
