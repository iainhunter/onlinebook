<?php

    require_once("../login/common.php");
    require_once("../ChromePhp.php");

    if(empty($_SESSION['user']))
    {
        header("Location: login/login.php");
        exit;
    }

    $user = $_SESSION['user'];
    $userId = $user['User_ID'];
    $username = $user['Username'];
    
    $answersQuery = "
        SELECT User_Input
        FROM Users_Answers
        WHERE User_ID = ? AND Chapter_Name = 'Sprinting'";

    $answersStmt = $db->prepare($answersQuery);
    $answersStmt->execute([$userId]);
    $answersRows = $answersStmt->fetchAll();

    $answers = [];
    $problemNum = 0;
    foreach($answersRows as $row) {
        $answers[] = $row['User_Input'];
        $problemNum++;
    }

    if($problemNum === 0) {
        $answersString = '';
    } else {
        $problemNumString = $problemNum . ';;';
        array_unshift($answers, $problemNumString);
        $answersString = implode(';;', $answers);
    }

    $timeStampQuery = "
        SELECT Time_Stamp
        FROM Users_Answers
        WHERE User_ID = ? AND Chapter_Name = 'Sprinting' AND Question = '1'";

    $timeStampStmt = $db->prepare($timeStampQuery);
    $timeStampStmt->execute([$userId]);
    $timeStampRows = $timeStampStmt->fetchAll();

    $timeStampNum = 0;
    $timeStamp = '';
    foreach($timeStampRows as $row) {
        if($timeStampNum === 0) {
            $timeStamp = $row['Time_Stamp'];
            $timeStampNum++;
        }
    }

    $outputString = $answersString . $timeStamp;

    echo $outputString;

?>