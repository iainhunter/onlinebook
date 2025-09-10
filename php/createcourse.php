<?php
    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
    include ("../ChromePhp.php");

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

    if (!$conn) {

    	die('Could not connect: ' . mysqli_error($conn));
    }

        $query = "SELECT 1 FROM Courses WHERE Instructor = :username AND CourseName = :coursename";

        $query_params = array(
            ':username' => $_SESSION['user']['Username'],
            ':coursename' => "Meghan"
        );

        try
        {
            $stmt = $db->prepare($query);
            $result = $stmt->execute($query_params);
        }
        catch(PDOException $ex)
        {
            
            $trace = $ex->getTrace();
            echo $ex->getMessage().' in '.$ex->getFile().' on line '.$ex->getLine().' called from '.$trace[0]['file'].' on line '.$trace[0]['line'];
            die("Failed to run query.");
        }
        $row = $stmt->fetch();
echo $query;
echo $row;

        if($row)
        {
            die("This course name is already in use");
        }

    $sql = "INSERT INTO `Courses`(`CourseName`, `CourseCodename`, `Instructor`) VALUES ('Meghan','MOrgan','". $_SESSION['user']['Username'] . "')";
    $result = $conn->query($sql);


echo $sql;


mysqli_close($conn);

?>