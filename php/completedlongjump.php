<?php

	//Not In Use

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

  	//Read your session (if it is set)
  	$data = htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8');

	// Create connection
	$conn = mysqli_connect($servername, $username, $password, $dbname);

	if (!$conn) {
		die('Could not connect: ' . mysqli_error($conn));
	}

	$sql = "SELECT `resultsLJ` FROM `users` WHERE username = '" . $data . "'";

	$result = $conn->query($sql);

mysql_close($conn);

?>
