<?php
    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
    include ("../ChromePhp.php");

// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

    if (!$conn) {

    	die('Could not connect: ' . mysqli_error($conn));
    }

    $sql = "UPDATE `Courses` SET `ActiveCourse`= 0 WHERE Instructor = '" . $_SESSION['user']['Username'] . "'";
    $result = $conn->query($sql);

    $coursename = str_replace("'", "\'", $_POST['dropdownValue']);

    $sql = "UPDATE `Courses` SET `ActiveCourse`= 1 WHERE Instructor = '" . $_SESSION['user']['Username'] . "' AND CourseName = \"" . $coursename . "\"";
    $result = $conn->query($sql);
    
    //Get coursecode
    $query = "SELECT `CourseCodename` FROM Courses WHERE Coursename = '" . $coursename . "'";

    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $course = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }

    $coursecode = $course[0]['CourseCodename'];

    $sql = "UPDATE `Users` SET `Course`= '" . $coursename . "', `CourseCode`= '" . $coursecode . "' WHERE Username = '" . $_SESSION['user']['Username'] . "'";
    $result = $conn->query($sql);
    
    echo $_POST['dropdownValue'] . "<br>Course code for students to attach to course is: " . $coursecode;

mysqli_close($conn);

?>