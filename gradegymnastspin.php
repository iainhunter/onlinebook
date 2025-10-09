<?php
require("../login/common.php");
include("../ChromePhp.php");

if (empty($_SESSION['user'])) {
    header("Location: ../login/login.php");
    die("Redirecting to login.php");
}

// get user id from session
$data = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');

$columnArr = ["A","B","C","D","E","F","G", 0];

$numQuestions = 6;
$continue = true;
$answer = [];

// Validate ONLY MC questions q1..q6
for ($i = 0; $i < $numQuestions; $i++) {
    $qnum = $i + 1;
    $answer[$i] = $_GET['q' . $qnum] ?? null;

    // allow blank/omitted answers if you want:
    if ($answer[$i] === null || $answer[$i] === '') {
        // uncomment next line to allow blanks without blocking
        // $answer[$i] = 0;
        // OR if blanks should block:
        // $continue = false;
    } else if (!in_array($answer[$i], $columnArr, false)) {
        $continue = false;
    }
}

// Capture free response separately (q7)
$answer[$numQuestions] = $_GET['q7'] ?? '';

/** mark correctness **/
$isCorrect = [0,0,0,0,0,0];
$isCorrect[0] = ($answer[0] === "B") ? 1 : 0;
$isCorrect[1] = ($answer[1] === "B") ? 1 : 0;
$isCorrect[2] = ($answer[2] === "C") ? 1 : 0;
$isCorrect[3] = ($answer[3] === "C") ? 1 : 0;
$isCorrect[4] = ($answer[4] === "B") ? 1 : 0;
$isCorrect[5] = ($answer[5] === "D") ? 1 : 0;

$answer1 = $isCorrect[0] ? "CorrectB" : "";
$answer2 = $isCorrect[1] ? "CorrectB" : "";
$answer3 = $isCorrect[2] ? "CorrectC" : "";
$answer4 = $isCorrect[3] ? "CorrectC" : "";
$answer5 = $isCorrect[4] ? "CorrectB" : "";
$answer6 = $isCorrect[5] ? "CorrectD" : "";

echo $answer1 . ";;" . $answer2 . ";;" . $answer3 . ";;" . $answer4 . ";;" . $answer5 . ";;" . $answer6;

date_default_timezone_set("America/Denver");
$now = date('Y-m-d H:i:s'); // good for DATETIME

if ($continue === true) {

    // open db connection
    $conn = mysqli_connect($host, $username, $password, $dbname);
    if (!$conn) {
        die('Could not connect: ' . mysqli_connect_error());
    }

    // Ensure a unique key exists on (User_ID, Chapter_Name, Question)
    // ALTER TABLE Users_Answers ADD UNIQUE KEY uq_user_chapter_q (User_ID, Chapter_Name, Question);

    // Prepared statement for MC q1..q6 (Type='MC')
    $stmt = $conn->prepare("
        INSERT INTO Users_Answers
            (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp)
        VALUES
            (?, 8, 'Gymnast Spin', ?, ?, ?, 'MC', ?)
        ON DUPLICATE KEY UPDATE
            User_Input = VALUES(User_Input),
            Is_Correct = VALUES(Is_Correct),
            Type = 'MC',
            Time_Stamp = VALUES(Time_Stamp)
    ");
    if (!$stmt) {
        die('Prepare failed (MC): ' . $conn->error);
    }

    for ($i = 1; $i <= $numQuestions; $i++) {
        $j = $i - 1;
        $q = $i;
        $text = $answer[$j] ?? null;
        $correct = $isCorrect[$j];

        // convert blanks to 0 if desired:
        if ($text === null || $text === '') $text = 0;

        if (!$stmt->bind_param('sisss', $data, $q, $text, $correct, $now)) {
            die('Bind failed (MC): ' . $stmt->error);
        }
        if (!$stmt->execute()) {
            // log error for visibility
            error_log("MC upsert failed for q{$q}: " . $stmt->error);
            die('Execute failed (MC): ' . $stmt->error);
        }
    }
    $stmt->close();

    // free response q7 (Type='SA', Is_Correct = NULL)
    $questionNum = $numQuestions + 1;
    $freeResponse = $answer[$numQuestions];

    $stmt2 = $conn->prepare("
        INSERT INTO Users_Answers
            (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp)
        VALUES
            (?, 8, 'Gymnast Spin', ?, ?, NULL, 'SA', ?)
        ON DUPLICATE KEY UPDATE
            User_Input = VALUES(User_Input),
            Type = 'SA',
            Time_Stamp = VALUES(Time_Stamp)
    ");
    if (!$stmt2) {
        die('Prepare failed (SA): ' . $conn->error);
    }

    if (!$stmt2->bind_param('siss', $data, $questionNum, $freeResponse, $now)) {
        die('Bind failed (SA): ' . $stmt2->error);
    }
    if (!$stmt2->execute()) {
        error_log("SA upsert failed for q{$questionNum}: " . $stmt2->error);
        die('Execute failed (SA): ' . $stmt2->error);
    }
    $stmt2->close();

    mysqli_close($conn);
}
?>
