<?php
// ===== Optional while debugging =====
// mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
// ini_set('display_errors', 1);
// error_reporting(E_ALL);
// ===================================

require("../login/common.php");
include ("../ChromePhp.php");

if (empty($_SESSION['user'])) {
    header("Location: ../login/login.php");
    die("Redirecting to login.php");
}

// ---- Quiz config ----
$chapterNum   = 2;
$chapterName  = 'Sprinting';
$numQuestions = 3;                         // MC: q1..q3; free-response: q4
$validChoices = ["A","B","C","D","E","F","G", 0];

// ---- User ----
$data = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');

// Helper: support POST or GET
function reqParam($k){ return $_POST[$k] ?? $_GET[$k] ?? null; }

// ---- Collect answers ----
$answers  = [];
$continue = true;

// MC q1..q3  (note the <, not <=)
for ($i = 0; $i < $numQuestions; $i++) {
    $qnum = $i + 1;                        // 1..3
    $ans  = reqParam('q' . $qnum);

    // Allow blank → store sentinel 0
    if ($ans === null || $ans === '') $ans = 0;

    // Validate only non-blank
    if ($ans !== 0 && !in_array($ans, $validChoices, true)) {
        $continue = false;
        // echo "Invalid input for q{$qnum}: {$ans} ";
    }
    $answers[$i] = $ans;
}

// Free response q4
$answers[$numQuestions] = reqParam('q4') ?? '';

// ---- Correctness key (yours): q1=D, q2=B, q3=A ----
$isCorrect = [0,0,0];
$isCorrect[0] = ($answers[0] === "D") ? 1 : 0;
$isCorrect[1] = ($answers[1] === "B") ? 1 : 0;
$isCorrect[2] = ($answers[2] === "A") ? 1 : 0;

// Optional echo to preserve existing front-end behaviour
$answer1 = $isCorrect[0] ? "CorrectD" : "";
$answer2 = $isCorrect[1] ? "CorrectB" : "";
$answer3 = $isCorrect[2] ? "CorrectA" : "";
echo $answer1 . ";;" . $answer2 . ";;" . $answer3;

date_default_timezone_set("America/Denver");
$now = date('Y-m-d H:i:s'); // for DATETIME; switch to Y-m-d if column is DATE

if ($continue === true) {
    // Open DB
    $conn = mysqli_connect($host, $username, $password, $dbname);
    if (!$conn) die('Could not connect: ' . mysqli_connect_error());

    // ---------- MC upsert (q1..q3) ----------
    // 7 placeholders -> bind types 'sisisis'
    $sqlMC = "
        INSERT INTO Users_Answers
            (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp)
        VALUES
            (?, ?, ?, ?, ?, ?, 'MC', ?)
        ON DUPLICATE KEY UPDATE
            User_Input = VALUES(User_Input),
            Is_Correct = VALUES(Is_Correct),
            Type = 'MC',
            Time_Stamp = VALUES(Time_Stamp)
    ";
    $stmtMC = $conn->prepare($sqlMC);
    if (!$stmtMC) die('Prepare failed (MC): ' . $conn->error);

    for ($i = 1; $i <= $numQuestions; $i++) {
        $j = $i - 1;
        $q = $i;
        $text    = $answers[$j];     // 0 if blank
        $correct = $isCorrect[$j];   // 0/1

        if (!$stmtMC->bind_param('sisisis', $data, $chapterNum, $chapterName, $q, $text, $correct, $now)) {
            die('Bind failed (MC): ' . $stmtMC->error);
        }
        if (!$stmtMC->execute()) {
            error_log("MC upsert failed for q{$q}: " . $stmtMC->error);
            die('Execute failed (MC): ' . $stmtMC->error);
        }
    }
    $stmtMC->close();

    // ---------- Free response upsert (q4) ----------
    // If Is_Correct must be NULL in schema, set $saIsCorrectAllowsNull = true.
    $questionNum  = $numQuestions + 1;        // 4
    $freeResponse = $answers[$numQuestions];
    $saIsCorrectAllowsNull = false;           // flip to true if column allows NULL

    if ($saIsCorrectAllowsNull) {
        $sqlSA = "
            INSERT INTO Users_Answers
                (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp)
            VALUES
                (?, ?, ?, ?, ?, NULL, 'SA', ?)
            ON DUPLICATE KEY UPDATE
                User_Input = VALUES(User_Input),
                Type = 'SA',
                Time_Stamp = VALUES(Time_Stamp)
        ";
    } else {
        $sqlSA = "
            INSERT INTO Users_Answers
                (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp)
            VALUES
                (?, ?, ?, ?, ?, 0, 'SA', ?)
            ON DUPLICATE KEY UPDATE
                User_Input = VALUES(User_Input),
                Type = 'SA',
                Time_Stamp = VALUES(Time_Stamp)
        ";
    }

    // 6 placeholders -> bind types 'sisiss'
    $stmtSA = $conn->prepare($sqlSA);
    if (!$stmtSA) die('Prepare failed (SA): ' . $conn->error);

    if (!$stmtSA->bind_param('sisiss', $data, $chapterNum, $chapterName, $questionNum, $freeResponse, $now)) {
        die('Bind failed (SA): ' . $stmtSA->error);
    }
    if (!$stmtSA->execute()) {
        error_log("SA upsert failed for q{$questionNum}: " . $stmtSA->error);
        die('Execute failed (SA): ' . $stmtSA->error);
    }
    $stmtSA->close();

    mysqli_close($conn);
}
?>
