<?php
    require("../login/common.php");
    include ("../ChromePhp.php");
    if(empty($_SESSION['user']))
    {
        header("Location: login/login.php");
        die("Redirecting to login.php");
    }
    $userid = $_SESSION['user']['User_ID'];

	//Get CourseCode
    $query = "SELECT CourseCodename FROM `Courses` WHERE Instructor = '" . $_SESSION['user']['Username'] . "' AND ActiveCourse = 1";
    try
    {
        $stmt = $db->prepare($query);
        $stmt->execute();
        $rows = $stmt->fetchAll();
    }
    catch(PDOException $ex)
    {
        die("Failed to run query " . $query . ": " . $ex->getMessage());
    }

    //Prepare data
    foreach($rows as $row) {
        $coursecodename = $row['CourseCodename'];
	}
    
	//Get Students
    $query = "SELECT Fname, Lname, email FROM `Users` WHERE Account_Type = 'Student' AND CourseCode = '" . $coursecodename . "' ORDER BY Lname";
    try
    {
        $stmt = $db->prepare($query);
        $stmt->execute();
        $rows = $stmt->fetchAll();
    }
    catch(PDOException $ex)
    {
        die("Failed to run query " . $query . ": " . $ex->getMessage());
    }

    //Prepare data
	$content = "<table class='tablecolored'><tr><th>Name</th><th>Email</th><th># Video Quizzes Completed</th><th>Total # Problems Solved</th></tr>";
    foreach($rows as $row) {
        $content .= "<tr><td>" . $row['Lname'] . ", " . $row['Fname'] . "</td><td>" . $row['email'] . "</td></tr>";
	}
	$content .= "</table>";
    echo $content;


mysqli_close($conn);

?>