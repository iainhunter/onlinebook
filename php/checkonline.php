<?php

// First we execute our common code to connection to the database and start the session
require("../login/common.php");
include ("../ChromePhp.php");

// At the top of the page we check to see whether the user is logged in or not
if(empty($_SESSION['user']))
{
    // If they are not, we redirect them to the login page.
    header("Location: ../login/login.php");

    // Remember that this die statement is absolutely critical.  Without it,
    // people can view your members-only content without logging in.
    die("Redirecting to login.php");
}

// Everything below this point in the file is secured by the login system

// We can retrieve a list of members from the database using a SELECT query.
// In this case we do not have a WHERE clause because we want to select all
// of the rows from the database table.
$txtuser = htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8');

$query = "SELECT Username FROM Users WHERE Username = :username";

try {
    // Prepare the SQL query
    $stmt = $db->prepare($query);
    // Bind the parameters
    $stmt->bindParam(':username', $txtuser);
    // Execute the query
    $stmt->execute();
    // Fetch the result
    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    // Get the username from the result
    $myarray = $result['Username'];
} catch(PDOException $ex) {
    // Note: On a production website, you should not output $ex->getMessage().
    // It may provide an attacker with helpful information about your code.
    die("Failed to run query: " . $ex->getMessage());
}

echo $myarray;

?>
