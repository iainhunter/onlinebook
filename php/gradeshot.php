<?php
// ===== (optional while debugging) =====
// mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
// ini_set('display_errors', 1);
// error_reporting(E_ALL);
// =====================================

require("../login/common.php");
include ("../ChromePhp.php");

if (empty($_SESSION['user'])) {
    header("Location: ../login/login.php");
    die("Redirecting to login.php");
}

// ---- Quiz config ----
$chapterNum   = 3;
$chapterName  = 'Shot Put';
$numQuestions = 6;                         // MC: q1..q6; free-response: q7
$validChoices = ["A","B","C","D","E","F","G", 0];

// ---- User ----
$data = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');

// Helper: POST preferred, fall back to GET
function reqParam($k){ return $_POST[$k] ?? $_GET[$k] ?? null; }

// ---- Collect answers ----
$answers  = [];
$continue = true;

// MC q1..q6  (note the <, not <=)
for ($i = 0; $i < $numQuestions; $i++) {
    $qnum = $i + 1;                        // 1..6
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

// Free response q7
$answers[$numQuestions] = reqParam('q7') ?? '';

// ---- Correctness key for Shot Put ----
// q1=C, q2=A, q3=D, q4=B, q5=C, q6=C
$isCorrect = [0,0,0,0,0,0];
$isCorrect[0] = ($answers[0] === "C") ? 1 : 0;
$isCorrect[1] = ($answers[1] === "A") ? 1 : 0;
$isCorrect[2] = ($answers[2] === "D") ? 1 : 0;
$isCorrect[3] = ($answers[3] === "B") ? 1 : 0;
$isCorrect[4] = ($answers[4] === "C") ? 1 : 0;
$isCorrect[5] = ($answers[5] === "C") ? 1 : 0;

// Optional echo (matches your prior behaviour)
$tag = function($i, $letter) use($isCorrect) { return $isCorrect[$i] ? ("Correct".$letter) : ""; };
echo $tag(0,"C") . ";;" . $tag(1,"A") . ";;" . $tag(2,"D") . ";;" . $tag(3,"B") . ";;" . $tag(4,"C") . ";;" . $tag(5,"C");

date_default_timezone_set("America/Denver");
$now = date('Y-m-d H:i:s'); // for DATETIME; switch to Y-m-d if column is DATE

if ($continue === true) {
    // Open DB
    $conn = mysqli_connect($host, $username, $password, $dbname);
    if (!$conn) die('Could not connect: ' . mysqli_connect_error());

    // ---------- MC upsert (q1..q6) ----------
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

    // ---------- Free response upsert (q7) ----------
    // If Is_Correct can be NULL in your schema, set $saIsCorrectAllowsNull = true.
    $questionNum  = $numQuestions + 1;        // 7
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
