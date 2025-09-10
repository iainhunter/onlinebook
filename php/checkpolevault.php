

<?php
require_once("../login/common.php");
require_once("../ChromePhp.php");

// Check if user is logged in, otherwise redirect to login page
if(empty($_SESSION['user']))
{
    header("Location: login/login.php");
    die("Redirecting to login.php");
}

// Retrieve user ID and username from session
$userId = $_SESSION['user']['User_ID'];
$username = htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8');

// Retrieve user answers for Shot Put chapter
$query = "
    SELECT User_Input
    FROM Users_Answers
    WHERE User_ID = :userId AND Chapter_Name = 'Pole Vault'
";
$stmt = $db->prepare($query);
$stmt->execute(['userId' => $userId]);
$rows = $stmt->fetchAll(PDO::FETCH_COLUMN);

// Concatenate user answers into a single string separated by ';;'
$answersString = implode(';;', $rows);

// Add problem number to string if there are any answers
$problemCount = count($rows);
if ($problemCount > 0) {
    $answersString .= ";;$problemCount";
}

// Retrieve timestamp for question 1 in Shot Put chapter
$query = "
    SELECT Time_Stamp
    FROM Users_Answers
    WHERE User_ID = :userId AND Chapter_Name = 'Pole Vault' AND Question = '1'
";
$stmt = $db->prepare($query);
$stmt->execute(['userId' => $userId]);
$rows = $stmt->fetchAll(PDO::FETCH_COLUMN);

// Add timestamp to answers string if it exists
if (count($rows) > 0) {
    $answersString .= ";;{$rows[0]}";
}

echo $answersString;
