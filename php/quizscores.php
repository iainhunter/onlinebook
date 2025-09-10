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
        die($_SESSION['user']);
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
    // a username is user submitted content we must use htmlentities on it before displaying it to the user.
//Get User
    $query = "SELECT Username FROM `Users` WHERE User_ID = '" . $_SESSION['user']['User_ID'] . "'";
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

	$coursecodename = "";
    //Prepare data
    foreach($rows as $row) {
        $username = $row['Username'];
	}

//Get CourseCode
    $query = "SELECT CourseCodename FROM `Courses` WHERE Instructor = '" . $username . "' AND ActiveCourse = 1";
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

	$coursecodename = "";
    //Prepare data
    foreach($rows as $row) {
        $coursecodename = $row['CourseCodename'];
	}

    // Everything below this point in the file is secured by the login system
    // We can retrieve a list of members from the database using a SELECT query.
    // In this case we do not have a WHERE clause because we want to select all
    // of the rows from the database table.
    $query = "SELECT User_ID, Username, Fname, Lname, Email, Register_Date
                FROM Users
				WHERE CourseCode = '" . $coursecodename . "'
                ORDER BY Username, Lname";

    try
    {
        $result = $db->prepare($query);
        $result->execute();
        $userIDs = $result->fetchAll();
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query.");
    }

    $query = "SELECT User_ID, Chapter_Name, Question, User_Input, Time_Stamp
                     FROM Users_Answers";

    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $userAnswers = $result->fetchAll();
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query.");
    }

?>

<html>
<head>
	</head>

<table width="600px" class="tablecolored" id="myTable" border="1">
    <tr>
        <th width="60"># Quizzes Completed</th>
        <th width="150">Name</th>
        <th width="180">email</th>
        <!--<th>id</th>
        <th width="180">Reg Date</th>
		<th>Long Jump</th>
		<th>Usain</th>
		<th>Shot Put</th>
		<th>High Jump</th>
		<th>Pole Vault</th>
		<th>Race Start</th>
		<th>Running Speeds</th>
		<th>Gymnast Spin</th>  -->
    </tr>

    <?php
		if ($_SESSION['user']['Account_Type'] = "Teacher" || $_SESSION['user']['Account_Type'] = "TA") {
		

			
			$count = 0;
			
		foreach($userIDs as $userID):
			$count = $count + 1;

			$regdate = strtotime($userID['Register_Date']);
			$firstdate = strtotime("2019-6-27");
			$datediff = $regdate - $firstdate;
			
			if ($datediff > 0) {
				
	
				
  	$points = 0;
    $longJumpStr = '';
    $longJumpDate = '';
    $sprintingStr = '';
    $sprintingDate = '';
    $shotPutStr = '';
    $shotPutDate = '';
    $standingStartStr = '';
    $standingStartDate = '';
    $poleVaultStr = '';
    $poleVaultDate = '';
    $highJumpStr = '';
    $highJumpDate = '';
    $runningSpeedStr = '';
    $runningSpeedDate = '';
    $gymnastSpinStr = '';
    $gymnastSpinDate = '';
    foreach($userAnswers as $currentUserAnswer) {
        if($currentUserAnswer['User_ID'] == $userID['User_ID']) {
            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'Long Jump' && $currentUserAnswer['User_Input'] != '') {
                $longJumpStr = $longJumpStr . $currentUserAnswer['User_Input'] . ";;";
                $longJumpDate = $currentUserAnswer['Time_Stamp'];
            }

            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'Sprinting' && $currentUserAnswer['User_Input'] != '') {
                $sprintingStr = $sprintingStr . $currentUserAnswer['User_Input'] . ";;";
                $sprintingDate = $currentUserAnswer['Time_Stamp'];
            }

            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'Shot Put' && $currentUserAnswer['User_Input'] != '') {
                $shotPutStr = $shotPutStr . $currentUserAnswer['User_Input'] . ";;";
                $shotPutDate = $currentUserAnswer['Time_Stamp'];
            }

            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'Standing Start' && $currentUserAnswer['User_Input'] != '') {
                $standingStartStr = $standingStartStr . $currentUserAnswer['User_Input'] . ";;";
                $standingStartDate = $currentUserAnswer['Time_Stamp'];
            }

            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'Pole Vault' && $currentUserAnswer['User_Input'] != '') {
                $poleVaultStr = $poleVaultStr . $currentUserAnswer['User_Input'] . ";;";
                $poleVaultDate = $currentUserAnswer['Time_Stamp'];
            }

            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'High Jump' && $currentUserAnswer['User_Input'] != '') {
                $highJumpStr = $highJumpStr . $currentUserAnswer['User_Input'] . ";;";
                $highJumpDate = $currentUserAnswer['Time_Stamp'];
            }

            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'Running Speed' && $currentUserAnswer['User_Input'] != '') {
                $runningSpeedStr = $runningSpeedStr . $currentUserAnswer['User_Input'] . ";;";
                $runningSpeedDate = $currentUserAnswer['Time_Stamp'];
            }

            //If there is an answer and the chapter is correct, will add it to the substring and get the current data of the question
            if($currentUserAnswer['Chapter_Name'] == 'Gymnast Spin' && $currentUserAnswer['User_Input'] != '') {
                $gymnastSpinStr = $gymnastSpinStr . $currentUserAnswer['User_Input'] . ";;";
                $gymnastSpinDate = $currentUserAnswer['Time_Stamp'];
            }
        }
    }
	
    if (strlen($longJumpStr) > 3) { $points = $points + 1; $longJumpStr = $longJumpStr . $longJumpDate;}	  
    if (strlen($sprintingStr) > 3) { $points = $points + 1;	$sprintingStr = $sprintingStr . $sprintingDate;}
    if (strlen($shotPutStr) > 3) { $points = $points + 1; $shotPutStr = $shotPutStr . $shotPutDate;}
    if (strlen($highJumpStr) > 3) { $points = $points + 1; $highJumpStr = $highJumpStr . $highJumpDate;}
    if (strlen($poleVaultStr) > 3) { $points = $points + 1; $poleVaultStr = $poleVaultStr . $poleVaultDate;}
    if (strlen($standingStartStr) > 3) { $points = $points + 1; $standingStartStr = $standingStartStr . $standingStartDate;}
    if (strlen($runningSpeedStr) > 3) { $points = $points + 1; $runningSpeedStr = $runningSpeedStr . $runningSpeedDate;}
    if (strlen($gymnastSpinStr) > 3) { $points = $points + 1; $gymnastSpinStr = $gymnastSpinStr . $gymnastSpinDate;}
		
				$regdate = $userID['Register_Date'];
	?>

        <tr>
            <td><?php echo $points; ?></td>
            <td><?php echo htmlentities($userID['Lname'], ENT_QUOTES, 'UTF-8') . ", " . htmlentities($userID['Fname'], ENT_QUOTES, 'UTF-8'); ?></td>
            <td><?php echo htmlentities($userID['Email'], ENT_QUOTES, 'UTF-8'); ?></td>
            <!-- <td><?php echo htmlentities($userID['User_ID'], ENT_QUOTES, 'UTF-8'); ?></td>
            <td><?php echo htmlentities($regdate, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($longJumpStr, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($sprintingStr, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($shotPutStr, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($highJumpStr, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($poleVaultStr, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($sprintingStr, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($runningSpeedStr, ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?//php echo htmlentities($gymnastSpinStr, ENT_QUOTES, 'UTF-8'); ?></td>  -->
			
			
			
        </tr>
    <?php }
			endforeach; 
			
		}
	?>
</table>

	<script>
function sortTable() {
  var table, rows, switching, i, x, y, shouldSwitch;
  table = document.getElementById("myTable");
  switching = true;
  /*Make a loop that will continue until no switching has been done:*/
  while (switching) {
    //start by saying: no switching is done:
    switching = false;
    rows = table.rows;
    /*Loop through all table rows (except the first, which contains table headers):*/
    for (i = 1; i < (rows.length - 1); i++) {
      //start by saying there should be no switching:
      shouldSwitch = false;
      /*Get the two elements you want to compare, one from current row and one from the next:*/
      x = rows[i].getElementsByTagName("TD")[1];
      y = rows[i + 1].getElementsByTagName("TD")[1];
      //check if the two rows should switch place:
      if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
        //if so, mark as a switch and break the loop:
        shouldSwitch = true;
        break;
      }
    }
    if (shouldSwitch) {
      /*If a switch has been marked, make the switch and mark that a switch has been done:*/
      rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
      switching = true;
    }
  }
}
</script>
	
	</body>
</html>