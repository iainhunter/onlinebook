<?php
// ===== Optional dev diagnostics (comment out in prod) =====
// mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
// ini_set('display_errors', 1);
// error_reporting(E_ALL);
// =========================================================

require("../login/common.php");
include("../ChromePhp.php");

if (empty($_SESSION['user'])) {
    header("Location: ../login/login.php");
    die("Redirecting to login.php");
}

// ---- Quiz config ----
$chapterNum   = 1;
$chapterName  = 'Long Jump';
$numQuestions = 6;                   // MC: q1..q6; free-response: q7
$validChoices = ["A","B","C","D","E","F","G", 0];

// ---- User from session ----
$data = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');

// ---- Collect answers ----
// NOTE: if your form uses method="post", change $_GET to $_POST below.
$answers  = [];
$continue = true;

// MC q1..q6 (use < not <= to avoid off-by-one)
for ($i = 0; $i < $numQuestions; $i++) {
    $qnum = $i + 1;                           // 1..6
    $ans  = $_GET['q' . $qnum] ?? null;

    // Allow blank/omitted without blocking; store as 0
    if ($ans === null || $ans === '') $ans = 0;

    // Validate only when non-blank (0 is allowed sentinel)
    if ($ans !== 0 && !in_array($ans, $validChoices, true)) {
        $continue = false;
        // Uncomment to debug input:
        // echo "Invalid input for q{$qnum}: {$ans} ";
    }
    $answers[$i] = $ans;
}

// Free response q7 (string allowed)
$answers[$numQuestions] = $_GET['q7'] ?? '';

// ---- Correctness for q1..q6 (your key) ----
// q1=A, q2=C, q3=C, q4=C, q5=C, q6=A
$isCorrect = [0,0,0,0,0,0];
$isCorrect[0] = ($answers[0] === "A") ? 1 : 0;
$isCorrect[1] = ($answers[1] === "C") ? 1 : 0;
$isCorrect[2] = ($answers[2] === "C") ? 1 : 0;
$isCorrect[3] = ($answers[3] === "C") ? 1 : 0;
$isCorrect[4] = ($answers[4] === "C") ? 1 : 0;
$isCorrect[5] = ($answers[5] === "A") ? 1 : 0;

// Optional echo string
$tag = function($i, $letter) use($isCorrect) { return $isCorrect[$i] ? ("Correct".$letter) : ""; };
echo $tag(0,"A") . ";;" . $tag(1,"C") . ";;" . $tag(2,"C") . ";;" . $tag(3,"C") . ";;" . $tag(4,"C") . ";;" . $tag(5,"A");

// ---- Time stamp ----
date_default_timezone_set("America/Denver");
$now = date('Y-m-d H:i:s');   // good for DATETIME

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
        $text    = $answers[$j];     // already 0 if blank
        $correct = $isCorrect[$j];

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
    // If your schema allows NULL in Is_Correct, set it to NULL.
    // If NOT NULL, we’ll store 0 to avoid constraint errors.
    $questionNum  = $numQuestions + 1;
    $freeResponse = $answers[$numQuestions];

    $saIsCorrectAllowsNull = false;  // <— flip to true if column allows NULL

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
