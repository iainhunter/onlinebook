<?php



    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
    include ("../ChromePhp.php");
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
    $txtuser = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');
    $userid = $_SESSION['user']['User_ID'];



    //Grab each Times_Solved for current user and order by chapter,problem
    $query = "SELECT Times_Solved, Chapter, Problem
                FROM Users_Practice
                WHERE User_ID = '" . $userid . "'
                ORDER BY Chapter, Problem";
    try
    {
        // These two statements run the query against your database table.
        // $result = $conn->query($query);
        $stmt = $db->prepare($query);
        $stmt->execute();
        $rows = $stmt->fetchAll();
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query: " . $ex->getMessage());
    }



    // Finally, we can retrieve all of the found rows into an array using fetchAll
    $solvedString = "0,0,0,0,0,0,0,0,0,0,";



    // //Format the array the way the rest of the files require
    for($i = 1; $i < 15; $i++) {
        $problemCount = 0;
        if($i < 7 || $i == 8 || $i ==9 || $i == 10 || $i == 14) {
            //
            foreach($rows as $row) {
                if($row['Chapter'] == $i) {
                    //
                    $solvedString = $solvedString . $row['Times_Solved'] . ",";
                    $problemCount++;
                }
            }
            while($problemCount <= 9) {
                $solvedString = $solvedString . "0,";
                $problemCount++;
            }
        }
        //
        else {
            //
            $solvedString = $solvedString . "0,0,0,0,0,0,0,0,0,0,";
        }
    }




echo $solvedString;



?>
