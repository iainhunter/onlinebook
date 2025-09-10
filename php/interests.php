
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
  	$data = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');
    $userid = $_SESSION['user']['User_ID'];
	$interests = [];
	for($i = 1; $i <= 3; $i++) {
		$interest = filter_input(INPUT_GET, 'q' . $i, FILTER_SANITIZE_STRING);
		if($interest) {
			$interests[] = $interest;
		}
	}

// Query to get Activites from table
	$query = "SELECT Interest FROM `Interests` WHERE 1";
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

	if (continueq1 == true && continueq2 == true && continueq3 == true) {
		
// Create connection
	$conn = mysqli_connect($host, $username, $password, $dbname);

    if (!$conn) {

    	die('Could not connect: ' . mysqli_error($conn));
    }

    //


    for($i = 1; $i <= 3; $i++) {
        //Find the current Interest_ID to place in the Users_Interests table
        switch ($i) {
            case 1:
            $currentInterestCodeQuery = "SELECT Interest_ID FROM Interests WHERE Interest = '" . $interest1 .  "'";
                break;
            case 2:
            $currentInterestCodeQuery = "SELECT Interest_ID FROM Interests WHERE Interest = '" . $interest2 .  "'";
                break;
            case 3:
            $currentInterestCodeQuery = "SELECT Interest_ID FROM Interests WHERE Interest = '" . $interest3 .  "'";
                break;
        }

        try
        {
            // These two statements run the query against your database table.
            $stmt = $db->prepare($currentInterestCodeQuery);
            $stmt->execute();
            $row = $stmt->fetch();

        }
        catch(PDOException $ex)
        {
            // Note: On a production website, you should not output $ex->getMessage().
            // It may provide an attacker with helpful information about your code.
            die("Failed to run query.");
        }

        //
        $currentInterestCode = $row['Interest_ID'];

        //
        $sql = "SELECT Interest_ID FROM Users_Interests WHERE User_ID = '" . $userid . "' AND Preference_Rank = $i ";

        try
        {
            $result = $conn->query($sql);
        }
        catch(PDOException $ex)
        {
            // Note: On a production website, you should not output $ex->getMessage().
            // It may provide an attacker with helpful information about your code.
            die("Failed to run query.");
        }

        //Sets the new query to undate the current interest numbers Interest_ID

        if($result->num_rows > 0) {
            $sql = "UPDATE Users_Interests SET Interest_ID = $currentInterestCode WHERE User_ID = '" . $userid . "' AND Preference_Rank = $i ";
            $result = $conn->query($sql);
        }
        else {

            $sql = "INSERT INTO Users_Interests (User_ID, Interest_ID, Preference_Rank)
                        VALUES('" . $userid . "', $currentInterestCode, $i)";

            $result = $conn->query($sql);
        }

    }
	}
mysqli_close($conn);

?>