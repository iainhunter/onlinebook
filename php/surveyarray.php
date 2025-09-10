<?php

    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
    include('../ChromePhp.php');
	//ChromePhp::log("Hello");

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

//Preference Rank #1
    $query = "SELECT `Interest_ID` FROM `Users_Interests` WHERE `Preference_Rank` = '1'";
    try
    {
        // These two statements run the query against your database table.
        $result = $db->prepare($query);
        $result->execute();
        $rows = $result->fetchAll();
    }
    catch(PDOException $ex)
    {

        die("Failed to run query: " . $ex->getMessage());
    }
    foreach($rows as $row) {
        $myarray = $myarray . $row["Interest_ID"] . ",";
    }

	//Preference Rank #2
    $query = "SELECT `Interest_ID` FROM `Users_Interests` WHERE `Preference_Rank` = '2'";
    try
    {
        // These two statements run the query against your database table.
        $result = $db->prepare($query);
        $result->execute();
        $rows = $result->fetchAll();
    }
    catch(PDOException $ex)
    {

        die("Failed to run query: " . $ex->getMessage());
    }
    foreach($rows as $row) {
        $myarray = $myarray . $row["Interest_ID"] . ",";
    }

	//Preference Rank #3
    $query = "SELECT `Interest_ID` FROM `Users_Interests` WHERE `Preference_Rank` = '3'";
    try
    {
        // These two statements run the query against your database table.
        $result = $db->prepare($query);
        $result->execute();
        $rows = $result->fetchAll();
    }
    catch(PDOException $ex)
    {

        die("Failed to run query: " . $ex->getMessage());
    }
    foreach($rows as $row) {
        $myarray = $myarray . $row["Interest_ID"] . ",";
    }

echo $myarray;

?>
