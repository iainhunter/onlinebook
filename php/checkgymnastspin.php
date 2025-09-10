<?php
require_once "../login/common.php";
require_once "../ChromePhp.php";

// Check if the user is logged in, and redirect to the login page if not.
if (empty($_SESSION['user'])) {
    header("Location: login/login.php");
    die("Redirecting to login.php");
}

// Retrieve user input from the database
$userID = $_SESSION['user']['User_ID'];
$query = "SELECT User_Input FROM Users_Answers WHERE User_ID = :userID AND Chapter_Name = 'Gymnast Spin'";
$bindings = [':userID' => $userID];

try {
    $stmt = $db->prepare($query);
    $stmt->execute($bindings);
    $userInputs = $stmt->fetchAll(PDO::FETCH_COLUMN, 0);
} catch (PDOException $ex) {
    die("Failed to run query: " . $ex->getMessage());
}

// Prepare the output string, including the problem count and timestamp
$myArray = '';
$probNum = count($userInputs);
if ($probNum > 0) {
    $myArray = implode(';;', $userInputs) . ';;' . $probNum . ';;';

    $query = "SELECT Time_Stamp FROM Users_Answers WHERE User_ID = :userID AND Chapter_Name = 'Gymnast Spin' AND Question = '1'";
    try {
        $stmt = $db->prepare($query);
        $stmt->execute($bindings);
        $timeStamp = $stmt->fetchColumn();
        if ($timeStamp !== false) {
            $myArray .= $timeStamp;
        }
    } catch (PDOException $ex) {
        die("Failed to run query: " . $ex->getMessage());
    }
}

echo htmlentities($myArray, ENT_QUOTES, 'UTF-8');
