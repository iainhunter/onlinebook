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

	$accounttype = htmlentities($_SESSION['user']['Account_Type'], ENT_QUOTES, 'UTF-8');

echo $accounttype;

?>
