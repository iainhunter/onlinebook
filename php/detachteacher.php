<?php
    require("../login/common.php"); 
    if(empty($_SESSION['user'])) 
    { 
        header("Location: ../login/login.php"); 
        die("Redirecting to login.php"); 
    } 
    $date1 = strtotime($_SESSION['user']['Register_Date']);
    $date2 = strtotime(date('Y-m-d'));
    $secs = $date2 - $date1;
    if ($_SESSION['user']['Register_Date'] == '1111-11-11')
    {
        $secs = 0;
    }
    if($secs >= 31536000)
    {
        header("Location: access.php");
        die("Redirecting to access.php");
    }
// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);
    if (!$conn) {
    	die('Could not connect: ' . mysqli_error($conn));
    }
    //Clear course from Users table
    $sql = "UPDATE `Users` SET `Course`=\"\",`CourseCode`=\"\" WHERE Username = '" . $_SESSION['user']['Username'] . "'";
    $result = $conn->query($sql);

    //Remove Active Course from Courses table
    $sql = "UPDATE `Courses` SET `ActiveCourse`= 0 WHERE Instructor = '" . $_SESSION['user']['Username'] . "'";
    $result = $conn->query($sql);

mysqli_close($conn);
?>

