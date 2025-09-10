<?php
    require("../login/common.php");
    include ("../ChromePhp.php");
    if(empty($_SESSION['user']))
    {
        header("Location: login/login.php");
        die("Redirecting to login.php");
    }
    $userid = $_SESSION['user']['User_ID'];

	//Get Content
    $query = "SELECT CourseName, CourseCodename FROM `Courses` WHERE Instructor = '" . $_SESSION['user']['Username'] . "' AND ActiveCourse = 1";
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
        $content = $row['CourseName'];
        $coursecodename = $row['CourseCodename'];
	}
    
    echo $content . "<br>Course code for students to attach to course is: " . $coursecodename;


mysqli_close($conn);

?>