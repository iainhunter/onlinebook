<!DOCTYPE html>
<html>
<head>

</head>
<body>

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

  	//Read your session (if it is set)
  	$data = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');
    $userid = $_SESSION['user']['User_ID'];
	$activity1 = $_GET['q1'];
	$activity2 = $_GET['q2'];
	$activity3 = $_GET['q3'];

	// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

	// Query to get Activites from table
	$query = "SELECT Activity FROM `Activities` WHERE 1";
	$stmt = $db->prepare($query);
	$stmt->execute();
	$rows = $stmt->fetchAll();

	$continueq1 = false;
	$continueq2 = false;
	$continueq3 = false;

	foreach($rows as $row) {
		$result[] = $row;
	}

	// Array of all column names
	$columnArr = array_column($result, 'COLUMN_NAME');

	foreach ($columnArr as $value) {
		//Check if input is allowed, prevent SQL Injection
		if ($value == $q1) { $continueq1 = true; }
		if ($value == $q2) { $continueq2 = true; }
		if ($value == $q3) { $continueq3 = true; }
	}

	if ($continueq1 == true && $continueq2 == true && $continueq3 == true) {
	
    if (!$conn) {
    	die('Could not connect: ' . mysqli_error($conn));
    }

    for($i = 1; $i <= 3; $i++) {
        //Find the current Activity_ID to place in the Users_Activities table
        switch ($i) {
            case 1:
                $currentActivityCodeQuery = "SELECT Activity_ID FROM Activities WHERE Activity = ?";
                $activity = $activity1;
                break;
            case 2:
                $currentActivityCodeQuery = "SELECT Activity_ID FROM Activities WHERE Activity = ?";
                $activity = $activity2;
                break;
            case 3:
                $currentActivityCodeQuery = "SELECT Activity_ID FROM Activities WHERE Activity = ?";
                $activity = $activity3;
                break;
        }

        try
        {
            // Prepare the statement
            $stmt = $conn->prepare($currentActivityCodeQuery);
            // Bind the parameter
            $stmt->bind_param("s", $activity);
            // Execute the query
            $stmt->execute();
            // Get the result
            $result = $stmt->get_result();
            // Fetch the row
            $row = $result->fetch_assoc();
        }
        catch(PDOException $ex)
        {
            // Note: On a production website, you should not output $ex->getMessage().
            // It may provide an attacker with helpful information about your code.
            die("Failed to run query.");
        }

        //
$currentActivityCode = $row['Activity_ID'];

// Prepare the select query
$selectQuery = "SELECT `Activity_ID` FROM `Users_Activities` WHERE `User_ID` = :userid AND Preference_Rank = :i";
$selectStmt = $conn->prepare($selectQuery);

// Bind parameters
$selectStmt->bindParam(':userid', $userid);
$selectStmt->bindParam(':i', $i);

// Execute the select query
$selectStmt->execute();

// Set the new query to update the current activity numbers Activity_ID
if($selectStmt->rowCount() > 0) {
    // Prepare the update query
    $updateQuery = "UPDATE Users_Activities SET Activity_ID = :currentActivityCode WHERE User_ID = :userid AND Preference_Rank = :i";
    $updateStmt = $conn->prepare($updateQuery);

    // Bind parameters
    $updateStmt->bindParam(':userid', $userid);
    $updateStmt->bindParam(':i', $i);
    $updateStmt->bindParam(':currentActivityCode', $currentActivityCode);

    // Execute the update query
    $updateStmt->execute();
}
else {
    // Prepare the insert query
    $insertQuery = "INSERT INTO Users_Activities (`User_ID`, `Activity_ID`, `Preference_Rank`) VALUES(:userid, :currentActivityCode, :i)";
    $insertStmt = $conn->prepare($insertQuery);

    // Bind parameters
    $insertStmt->bindParam(':userid', $userid);
    $insertStmt->bindParam(':i', $i);
    $insertStmt->bindParam(':currentActivityCode', $currentActivityCode);

    // Execute the insert query
    $insertStmt->execute();
		echo $result;
        }
    }
	}
mysqli_close($conn);

?>
</body>
</html>
