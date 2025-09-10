<?php

    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
     include("../ChromePhp.php");
    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {
        // If they are not, we redirect them to the login page.
        header("Location: login/login.php");

        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to login.php");
    }

    // Everything below this point in the file is secured by the login system

    // We can retrieve a list of members from the database using a SELECT query.
    // In this case we do not have a WHERE clause because we want to select all
    // of the rows from the database table.
	$txtuser = htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8');
    $userid = $_SESSION['user']['User_ID'];
    $query = "SELECT Time_Stamp, Chapter, Question, User_Input
                FROM Users_Answers
                WHERE User_ID = '" . $userid . "'
                ORDER BY Chapter, Question";
    try
    {
        // These two statements run the query against your database table.
        $stmt = $db->prepare($query);
        $stmt->execute();

        // Finally, we can retrieve all of the found rows into an array using fetchAll
        $rows = $stmt->fetchAll();
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query: " . $ex->getMessage());
    }

    $solvedString = '';
    // //Format the array the way the rest of the files require
    for($i = 1; $i < 15; $i++) {
        $problemCount = 0;
        $currentString = '';
        if($i < 6 || $i == 8 || $i ==9 || $i == 10 || $i == 14) {
            //
            foreach($rows as $row) {
                if($row['Chapter'] == $i && $row['User_Input'] != '') {
                    //
                    $currentString = $currentString . $row['User_Input'] . ";;";
                    $problemCount++;
                }
            }
            while($problemCount != 10) {
                $currentString = $currentString . "0;;";
                $problemCount++;
            }

            foreach($rows as $row) {
                if($row['Chapter'] == $i && $row['Question'] == '1') {
                    //
                    $currentString = $currentString . $row['Time_Stamp'];
                }
            }

            if($i != 14) {
                //
                $currentString = $currentString . ":::";
            }
        }
        if($currentString == "0;;0;;0;;0;;0;;0;;0;;0;;0;;0;;:::") {
            $currentString = ":::";
            $solvedString = $solvedString . $currentString;
        } else {
            $solvedString = $solvedString . $currentString;
        }
    }

echo $solvedString;


?>
