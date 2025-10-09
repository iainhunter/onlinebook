<?php

	// First we execute our common code to connection to the database and start the session 
    require("../login/common.php"); 
     
    // At the top of the page we check to see whether the user is logged in or not 
    if(empty($_SESSION['user'])) 
    { 
        // If they are not, we redirect them to the login page. 
        header("Location: ../login/login.php"); 
         
        // Remember that this die statement is absolutely critical.  Without it, 
        // people can view your members-only content without logging in. 
        die("Redirecting"); 
    } 

    //Then, check to see if user has an active account or if their account is expired

    $date1 = strtotime($_SESSION['user']['Register_Date']);
    $date2 = strtotime(date('Y-m-d'));
    $secs = $date2 - $date1;// == <seconds between the two times>

    //This allows Admin Access for any user with the Register_Date of 1111-11-11, 0000-00-00 is the default register_date,
    //  so it wouldn't make sense to use 0000-00-00 for Admin Access...

    if ($_SESSION['user']['Register_Date'] == '1111-11-11')
    {
        $secs = 0;
    }

    //Check to see if user has active account or not, if not, then redirect back to access page to renew account

    if($secs >= 31536000) //This is the number of seconds in a year
    {
        // If they do not, we redirect them to the access page.
        header("Location: access.php");

        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to access.php");
    } 

    // Everything below this point in the file is secured by the login system 
     
    // We can display the user's username to them by reading it from the session array.  Remember that because 
    // a username is user submitted content we must use htmlentities on it before displaying it to the user.	if((empty($_SERVER["HTTPS"]) || $_SERVER["HTTPS"] !== "on"))

  	//Read your session (if it is set)
  	$data = htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8');
    $userid = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');
	$chapternum = (int)$_GET['q1'];
	$problemnum = (int)$_GET['q2'];

// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

if (!$conn) {
	die('Could not connect: ' . mysqli_error($conn));
}

$sql = "SELECT Times_Solved FROM Users_Practice WHERE User_ID = '" . $userid . "' AND Chapter = $chapternum AND Problem = $problemnum";



$result = $conn->query($sql);

if ($result->num_rows > 0) {
	$row = $result->fetch_assoc();
	$new_solves = $row["Times_Solved"] + 1;
 	$sql = "UPDATE Users_Practice SET Times_Solved = $new_solves WHERE User_ID = '" . $userid . "' AND Chapter = $chapternum AND Problem = $problemnum";
	$result = $conn->query($sql);
	echo($new_solves);
} else {
	$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem) VALUES ('" . $userid . "', 1, $chapternum, $problemnum)";
	$result = $conn->query($sql);
	echo(1);
}

mysqli_close($conn);

?>

