<?php

    // First we execute our common code to connection to the database and start the session
    require_once("../login/common.php");
    require_once("../ChromePhp.php");

    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {
        // If they are not, we redirect them to the login page.
        header("Location: login/login.php");
        exit();
    }

    // Everything below this point in the file is secured by the login system

    // Prepare the SQL statement to retrieve the user's input
    $txtuser = htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8');
    $userid = $_SESSION['user']['User_ID'];
    $query = "SELECT User_Input FROM Users_Answers WHERE User_ID = :userid AND Chapter_Name = 'Sprinting'";
    file_put_contents('query_log.txt', $query.PHP_EOL, FILE_APPEND);
    try
    {
        // Use prepared statements to prevent SQL injection attacks
        $stmt = $db->prepare($query);
        $stmt->bindParam(':userid', $userid);
        $stmt->execute();
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query: " . $ex->getMessage());
    }

    // Finally, we can retrieve all of the found rows into an array using fetchAll
    $probNum = 0;
    $myarray = '';
    foreach($rows as $row):
        $myarray .= $row['User_Input'] . ';;';
        $probNum++;
    endforeach;

    // If the string has no answers in it, set the string blankAC
    if($probNum === 0) {
        $myarray = '';
    } else {
        // Adds the problem number to the total string
        $myarray .= $probNum . ';;';
    }

    // Prepare the SQL statement to retrieve the timestamp
    $query = "SELECT Time_Stamp FROM Users_Answers WHERE User_ID = :userid AND Chapter_Name = 'Sprinting' AND Question = '1'";
    file_put_contents('query_log.txt', $query.PHP_EOL, FILE_APPEND);

    try
    {
        // Use prepared statements to prevent SQL injection attacks
        $stmt = $db->prepare($query);
        $stmt->bindParam(':userid', $userid);
        $stmt->execute();
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query: " . $ex->getMessage());
    }

    $timeStampNum = 0;
    foreach($rows as $row):
        if($timeStampNum === 0) {
            $myarray .= $row['Time_Stamp'];
            $timeStampNum++;
        }
    endforeach;

    // Output the final result
    echo htmlentities($myarray, ENT_QUOTES, 'UTF-8');


?>
