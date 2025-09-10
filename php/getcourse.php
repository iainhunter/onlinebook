<?php
    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
    include ("../ChromePhp.php");


// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

    if (!$conn) {

    	die('Could not connect: ' . mysqli_error($conn));
    }


            $sql = "SELECT Course FROM `Users` WHERE Username = '" . $_SESSION['user']['Username'] . "'";
            $result = $conn->query($sql);

if ($result->num_rows > 0) {
                // output data of each row
                while($row = $result->fetch_assoc()) {
                    $txtCourseName = $row["Course"];
                   echo $txtCourseName;
                }
            } else {
                echo "";
            }



mysqli_close($conn);

?>