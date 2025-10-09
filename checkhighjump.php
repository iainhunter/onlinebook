<?php

require_once("../login/common.php");
require_once("../ChromePhp.php");

// Check if user is logged in
if (empty($_SESSION['user'])) {
    header("Location: login/login.php");
    die("Redirecting to login.php");
}

// Retrieve user's input from the database
$userID = $_SESSION['user']['User_ID'];
$query = "SELECT User_Input FROM Users_Answers WHERE User_ID = :userID AND Chapter_Name = 'High Jump'";
$stmt = $db->prepare($query);
$stmt->bindParam(":userID", $userID);
$stmt->execute();
$rows = $stmt->fetchAll();

// Build a string of user's input and problem number
$myarray = "";
$probNum = 0;
foreach ($rows as $row) {
    $userInput = htmlentities($row['User_Input'], ENT_QUOTES, 'UTF-8');
    if (!empty($userInput)) {
        $myarray .= $userInput . ";;";
        $probNum++;
    }
}
if ($probNum > 0) {
    $myarray .= $probNum . ";;";
}

// Retrieve timestamp of user's first answer to problem 1
$query = "SELECT Time_Stamp FROM Users_Answers WHERE User_ID = :userID AND Chapter_Name = 'High Jump' AND Question = '1' ORDER BY Time_Stamp ASC LIMIT 1";
$stmt = $db->prepare($query);
$stmt->bindParam(":userID", $userID);
$stmt->execute();
$rows = $stmt->fetchAll();
if (count($rows) > 0) {
    $myarray .= $rows[0]['Time_Stamp'];
}

// Output the final string
echo $myarray;

?> 