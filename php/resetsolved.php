<?php
    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");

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
    $userid = $_SESSION['user']['User_ID'];
	$chapternum = $_GET['q1'];
	$problemnum = $_GET['q2'];

//Confirm queries are integers
$$problemnum = (int)$$problemnum;
$chapternum = (int)$chapternum;

// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

if (!$conn) {
	die('Could not connect: ' . mysqli_error($conn));
}



// Use prepared statements to prevent SQL injection attacks
$sql = "SELECT Times_Solved FROM Users_Practice WHERE User_ID = ? AND Chapter = ? AND Problem = ?";
$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, 'iss', $userid, $chapternum, $problemnum);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

if ($result->num_rows > 0) {
        $myarray = 0;
        $sql = "UPDATE Users_Practice SET Times_Solved = ? WHERE User_ID = ? AND Chapter = ? AND Problem = ?";
        $stmt = mysqli_prepare($conn, $sql);
        mysqli_stmt_bind_param($stmt, 'isi', $myarray, $userid, $chapternum, $problemnum);
        mysqli_stmt_execute($stmt);
        echo($sql);
    }
else {

  $sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem) VALUES (?, ?, ?, ?)";
      $stmt = mysqli_prepare($conn, $sql);
      mysqli_stmt_bind_param($stmt, 'isis', $userid, 0, $chapternum, $problemnum);
      mysqli_stmt_execute($stmt);
    }

mysqli_close($conn);

?>
</body>
</html>