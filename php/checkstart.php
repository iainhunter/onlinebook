<?php

require "../login/common.php";
require "../ChromePhp.php";

// Check if user is logged in
if (empty($_SESSION["user"])) {
    // Redirect to login page if not logged in
    header("Location: ../login/login.php");
    die("Redirecting to login.php");
}

// Get user ID and username
$user_id = $_SESSION["user"]["User_ID"];
$username = htmlentities($_SESSION["user"]["Username"], ENT_QUOTES, "UTF-8");

// Get user answers for chapter "Standing Start"
$chapter_name = "Standing Start";
$query = "
    SELECT User_Input
    FROM Users_Answers
    WHERE User_ID = :user_id AND Chapter_Name = :chapter_name";
$stmt = $db->prepare($query);
$stmt->execute(array(":user_id" => $user_id, ":chapter_name" => $chapter_name));
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

$answers = "";
$problem_count = 0;
foreach ($rows as $row) {
    $answer = $row["User_Input"];
    if (!empty($answer)) {
        $answers .= $answer . ";;";
        $problem_count++;
    }
}
if ($problem_count > 0) {
    $answers .= $problem_count . ";;";
}

// Get timestamp for question 1 in chapter "Standing Start"
$question = 1;
$query = "
    SELECT Time_Stamp
    FROM Users_Answers
    WHERE User_ID = :user_id AND Chapter_Name = :chapter_name AND Question = :question";
$stmt = $db->prepare($query);
$stmt->execute(array(":user_id" => $user_id, ":chapter_name" => $chapter_name, ":question" => $question));
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

$timestamp = "";
foreach ($rows as $row) {
    $timestamp = $row["Time_Stamp"];
    break;
}

// Concatenate answers and timestamp into a single string
$output = $answers . $timestamp;

// Output the result
echo $output;

?>
