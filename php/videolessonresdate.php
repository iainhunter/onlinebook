<?php
    require("../login/common.php");
    include ("../ChromePhp.php");

if(empty($_SESSION['user']))
    {
        header("Location: ../login/login.php");
        die("Redirecting to login.php");
    }
    //**********************************************Long Jump Grading***************************************
    $conn = mysqli_connect($host, $username, $password, $dbname);
    if (!$conn) die('Could not connect: ' . mysqli_error($conn));
    $textanswer = "";
    //Grab all of the resultsLJ, not depending on the student

    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'Long Jump'
                ORDER BY User_ID, Question";
    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $longJumpOutputs = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $longJumpStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";

    for($i = 0; $i < count($longJumpOutputs); $i++) {
        if($tmpUserID != "" && $longJumpOutputs[$i]["User_ID"] != $tmpUserID) {
            $longJumpStr =  $longJumpStr .  "6;;" . $lastTimeStamp;
            array_push($rows, $longJumpStr);
            $longJumpStr = "";
            $lastTimeStamp = "";
        }
        if($longJumpOutputs[$i]["Is_Correct"]) {
            $longJumpStr = $longJumpStr . "Correct";
        }
        $longJumpStr = $longJumpStr . $longJumpOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $longJumpOutputs[$i]["Time_Stamp"];
        $tmpUserID = $longJumpOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
  //Long Jump results
  for ($probNum = 0; $probNum <= 5; $probNum++) {
      $numStudents = 0;
      $tmpRow = 0;
      $numberCorrect = 0;
      foreach($rows as $row):
          $tmpRow=$tmpRow+1;
          if ($row != "" ) {
              $results_string = $row;
              $results_split = explode(";;", $results_string);
              //Check if results are new enough
              $selecteddate = $_GET['q1'];
              $today = date("d-M-Y");
              $diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
              $actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
              if ($actualdiff<$diff) {
                  $studentNumber[$numStudents] = $tmpRow;
                  $numStudents = $numStudents + 1;
                  if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
                  if (substr($results_split[$probNum], 0, -1) == "Correct") {
                      $numberCorrect++;
                  }
              }
              }
          }
      endforeach;
      array_push($numCorrect, $numberCorrect);
  }


  $textrow = rand(0,$numStudents-1);
  $tmpRow = 0;
  if ($whichQuiz=="longjump") {
      foreach($rows as $row):
          $tmpRow=$tmpRow+1;
          if ($row != "" ) {
                  $results_string = $row;
                  $results_split = explode(";;", $results_string);
                  //Check if results are new enough
                  $today = date("d-M-Y");
                  $diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
                  $actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
                  if ($actualdiff<$diff) {
                      if ($tmpRow==$studentNumber[$textrow]) {
                          if ($results_split[6]<>"") { $textanswer = "Long Jump Response: " . $results_split[6]; }
                          else
                          {$textanswer = "No response given by this student"; }
                      }
                  }
              }
          endforeach;
  }
  $numProbs = $probNum;
  	echo "<table border=1><tr><th>Lesson</th>
		<th>Number of Students</th>
		<th>1</th>
		<th>2</th>
		<th>3</th>
		<th>4</th>
		<th>5</th>
		<th>6</th>
		<th>Text Resonses</th>
		</tr><tr><td>Chapter 1: Long Jump</td>";
		echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs-1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	echo "<td><button onclick='updateData(\"longjump\")'>Show another response</button>";
	echo "</td></tr>";




    //***************************************Sprinting Grading*******************************************
    //Grab all of the sprinting, not depending on the student
    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'Sprinting'
                ORDER BY User_ID, Question";
    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $sprintingOutputs = $result->fetchAll(PDO::FETCH_ASSOC);    
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $sprintingStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";

    for($i = 0; $i < count($sprintingOutputs); $i++) {
        if($tmpUserID != "" && $sprintingOutputs[$i]["User_ID"] != $tmpUserID) {
            $sprintingStr =  $sprintingStr .  "3;;" . $lastTimeStamp;
            array_push($rows, $sprintingStr);
            $sprintingStr = "";
            $lastTimeStamp = "";
        }
        if($sprintingOutputs[$i]["Is_Correct"]) {
            $sprintingStr = $sprintingStr . "Correct";
        }
        $sprintingStr = $sprintingStr . $sprintingOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $sprintingOutputs[$i]["Time_Stamp"];
        $tmpUserID = $sprintingOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
    //Sprinting results Multiple Choice
    for ($probNum = 0; $probNum <= 2; $probNum++) {  //Change to correct $probnum
		$numStudents = 0;
		$tmpRow = 0;
        $numberCorrect = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
				$results_string = $row;
				$results_split = explode(";;", $results_string);
				//Check if results are new enough
				$selecteddate = $_GET['q1'];
				$today = date("d-M-Y");
				$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
				$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
				if ($actualdiff<$diff) {
					$studentNumber[$numStudents] = $tmpRow;
					$numStudents = $numStudents + 1;
					if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
					if (substr($results_split[$probNum], 0, -1) == "Correct") {
							$numberCorrect++;
						}
					}
				}
			}
		endforeach;
        array_push($numCorrect, $numberCorrect);

	}
	$textrow = rand(0,$numStudents-1);
	$tmpRow = 0;
	if ($whichQuiz=="sprint") {
		$textrow = rand(0,$numStudents-1);
		$tmpRow = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "") {
					$results_string = $row != "";
					$results_split = explode(";;", $results_string);
					//Check if results are new enough
					$selecteddate = $_GET['q1'];
					$today = date("d-M-Y");
					$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
					$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
					if ($actualdiff<$diff) {
					if ($tmpRow==$studentNumber[$textrow]) {
						if ($results_split[3]<>"") { $textanswer = "Sprint Response: " . $results_split[3]; }
						else
						{$textanswer = "No response given by this student"; }
					}
					}
				}
			endforeach;
		}
	$numProbs = $probNum;
	echo "</tr><tr><td>Chapter 2: Sprinting</td>";
	echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs - 1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	//Add <td> for as many problems less than 6
	echo "<td>N/A</td>";
	echo "<td>N/A</td>";
	echo "<td>N/A</td>";
	echo "<td><button onclick='updateData(\"sprint\")'>Show another response</button>";
    

//*****************************************Shot put Grading*********************************************
    //Grab all of the shot put, not depending on the student
    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'Shot Put'
                ORDER BY User_ID, Question";

    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $shotPutOutputs = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $shotPutStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";

    for($i = 0; $i < count($shotPutOutputs); $i++) {
        if($tmpUserID != "" && $shotPutOutputs[$i]["User_ID"] != $tmpUserID) {
            $shotPutStr =  $shotPutStr .  "6;;" . $lastTimeStamp;
            array_push($rows, $shotPutStr);
            $shotPutStr = "";
            $lastTimeStamp = "";
        }
        if($shotPutOutputs[$i]["Is_Correct"]) {
            $shotPutStr = $shotPutStr . "Correct";
        }
        $shotPutStr = $shotPutStr . $shotPutOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $shotPutOutputs[$i]["Time_Stamp"];
        $tmpUserID = $shotPutOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
    for ($probNum = 0; $probNum <= 5; $probNum++) {
		$numStudents = 0;
		$tmpRow = 0;
        $numberCorrect = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
				$results_string = $row;
				$results_split = explode(";;", $results_string);
				//Check if results are new enough
				$selecteddate = $_GET['q1'];
				$today = date("d-M-Y");
				$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
				$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
				if ($actualdiff<$diff) {
					$studentNumber[$numStudents] = $tmpRow;
					$numStudents = $numStudents + 1;
					if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
					if (substr($results_split[$probNum], 0, -1) == "Correct") {
							$numberCorrect++;
						}
					}
				}
			}
		endforeach;
        array_push($numCorrect, $numberCorrect);
	}
	$textrow = rand(0,$numStudents-1);
	$tmpRow = 0;
	if ($whichQuiz=="shot") {
		$textrow = rand(0,$numStudents-1);
		$tmpRow = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
					$results_string = $row;
					$results_split = explode(";;", $results_string);
					//Check if results are new enough
					$selecteddate = $_GET['q1'];
					$today = date("d-M-Y");
					$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
					$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
					if ($actualdiff<$diff) {
					if ($tmpRow==$studentNumber[$textrow]) {
						if ($results_split[6]<>"") { $textanswer = "Shot Put Response: " . $results_split[6]; }  //Change these numbers to the location of the text response
						else
						{$textanswer = "No response given by this student"; }
					}
					}
				}
			endforeach;
		}
	$numProbs = $probNum;
	echo "</tr><tr><td>Chapter 3: Shot Put</td>";
	echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs - 1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	//Add <td> for as many problems less than 6
	echo "<td><button onclick='updateData(\"shot\")'>Show another response</button>";
    
//*************************************Standing Start Grading*********************************
    //Grab all of the Standing Start, not depending on the student
    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'Standing Start'
                ORDER BY User_ID, Question";
    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $standingStartOutputs = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $standingStartStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";
    for($i = 0; $i < count($standingStartOutputs); $i++) {
        if($tmpUserID != "" && $standingStartOutputs[$i]["User_ID"] != $tmpUserID) {
            $standingStartStr =  $standingStartStr .  "5;;" . $lastTimeStamp;
            array_push($rows, $standingStartStr);
            $standingStartStr = "";
            $lastTimeStamp = "";
        }
        if($standingStartOutputs[$i]["Is_Correct"]) {
            $standingStartStr = $standingStartStr . "Correct";
        }
        $standingStartStr = $standingStartStr . $standingStartOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $standingStartOutputs[$i]["Time_Stamp"];
        $tmpUserID = $standingStartOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
    //Standing Start results Multiple Choice
    for ($probNum = 0; $probNum <= 4; $probNum++) {
		$numStudents = 0;
		$tmpRow = 0;
        $numberCorrect = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
				$results_string = $row;
				$results_split = explode(";;", $results_string);
				//Check if results are new enough
				$selecteddate = $_GET['q1'];
				$today = date("d-M-Y");
				$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
				$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
				if ($actualdiff<$diff) {
					$studentNumber[$numStudents] = $tmpRow;
					$numStudents = $numStudents + 1;
					if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
					if (substr($results_split[$probNum], 0, -1) == "Correct") {
							$numberCorrect++;
						}
					}
				}
			}
		endforeach;
        array_push($numCorrect, $numberCorrect);
	}
	$textrow = rand(0,$numStudents-1);
	$tmpRow = 0;
	if ($whichQuiz=="start") {
		$textrow = rand(0,$numStudents-1);
		$tmpRow = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
					$results_string = $row;
					$results_split = explode(";;", $results_string);
					//Check if results are new enough
					$selecteddate = $_GET['q1'];
					$today = date("d-M-Y");
					$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
					$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
					if ($actualdiff<$diff) {
					if ($tmpRow==$studentNumber[$textrow]) {
						if ($results_split[5]<>"") { $textanswer = "Race Start Response: " . $results_split[5]; }  //Change these numbers to the location of the text response
						else
						{$textanswer = "No response given by this student"; }
					}
					}
				}
			endforeach;
		}
	$numProbs = $probNum;
	echo "</tr><tr><td>Chapter 4: Race Start</td>";
	echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs - 1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	//Add one <td> for as many problems less than 6
	echo "<td>N/A</td>";
	echo "<td><button onclick='updateData(\"start\")'>Show another response</button>";
    


//************************************Pole Vault Grading*************************************
    //Grab all of the Pole Vault, not depending on the student
    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'Pole Vault'
                ORDER BY User_ID, Question";
    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $poleVaultOutputs = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $poleVaultStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";
    for($i = 0; $i < count($poleVaultOutputs); $i++) {
        if($tmpUserID != "" && $poleVaultOutputs[$i]["User_ID"] != $tmpUserID) {
            $poleVaultStr =  $poleVaultStr .  "5;;" . $lastTimeStamp;
            array_push($rows, $poleVaultStr);
            $poleVaultStr = "";
            $lastTimeStamp = "";
        }
        if($poleVaultOutputs[$i]["Is_Correct"]) {
            $poleVaultStr = $poleVaultStr . "Correct";
        }
        $poleVaultStr = $poleVaultStr . $poleVaultOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $poleVaultOutputs[$i]["Time_Stamp"];
        $tmpUserID = $poleVaultOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
    //Pole Vault results Multiple Choice
    for ($probNum = 0; $probNum <= 4; $probNum++) {
		$numStudents = 0;
		$tmpRow = 0;
		$numberCorrect = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
				$results_string = $row;
				$results_split = explode(";;", $results_string);
							
				//Check if results are new enough
				$selecteddate = $_GET['q1'];
				$today = date("d-M-Y");
				$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
				$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
				if ($actualdiff<$diff) {
					$studentNumber[$numStudents] = $tmpRow;
					$numStudents = $numStudents + 1;
					if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
					if (substr($results_split[$probNum], 0, -1) == "Correct") {
							$numberCorrect++;
						}
					}
				}
				
			}
		endforeach;
        array_push($numCorrect, $numberCorrect);
	}
	$textrow = rand(0,$numStudents-1);
	$tmpRow = 0;
	if ($whichQuiz=="polevault") {
		$textrow = rand(0,$numStudents-1);
		$tmpRow = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
					$results_string = $row;
					$results_split = explode(";;", $results_string);
					//Check if results are new enough
					$selecteddate = $_GET['q1'];
					$today = date("d-M-Y");
					$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
					$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
					if ($actualdiff<$diff) {
					if ($tmpRow==$studentNumber[$textrow]) {
						if ($results_split[5]<>"") { $textanswer = "Pole Vault Response: " . $results_split[5]; }  //Change these numbers to the location of the text response
						else
						{$textanswer = "No response given by this student"; }
					}
					}
				}
			endforeach;
		}
	$numProbs = $probNum;
	echo "</tr><tr><td>Chapter 5: Pole Vault</td>";
	echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs - 1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	//Add one <td> for as many problems less than 6
    echo "<td>N/A</td>";
	echo "<td><button onclick='updateData(\"polevault\")'>Show another response</button>";



    //High Jump Grading
    //Grab all of the High Jump, not depending on the student
    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'High Jump'
                ORDER BY User_ID, Question";
    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $highJumpOutputs = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $highJumpStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";
    for($i = 0; $i < count($highJumpOutputs); $i++) {
        if($tmpUserID != "" && $highJumpOutputs[$i]["User_ID"] != $tmpUserID) {
            $highJumpStr =  $highJumpStr .  "4;;" . $lastTimeStamp;
            array_push($rows, $highJumpStr);
            $highJumpStr = "";
            $lastTimeStamp = "";
        }
        if($highJumpOutputs[$i]["Is_Correct"]) {
            $highJumpStr = $highJumpStr . "Correct";
        }
        $highJumpStr = $highJumpStr . $highJumpOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $highJumpOutputs[$i]["Time_Stamp"];
        $tmpUserID = $highJumpOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
    //High Jump results Multiple Choice
    for ($probNum = 0; $probNum <= 3; $probNum++) {
		$numStudents = 0;
		$tmpRow = 0;
		$numberCorrect = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
				$results_string = $row;
				$results_split = explode(";;", $results_string);
				//Check if results are new enough
				$selecteddate = $_GET['q1'];
				$today = date("d-M-Y");
				$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
				$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
				if ($actualdiff<$diff) {
					$studentNumber[$numStudents] = $tmpRow;
					$numStudents = $numStudents + 1;
					if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
					if (substr($results_split[$probNum], 0, -1) == "Correct") {
							$numberCorrect++;
						}
					}
				}
			}
		endforeach;
        array_push($numCorrect, $numberCorrect);
	}
	$textrow = rand(0,$numStudents-1);
	$tmpRow = 0;
	if ($whichQuiz=="highjump") {
		$textrow = rand(0,$numStudents-1);
		$tmpRow = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
					$results_string = $row;
					$results_split = explode(";;", $results_string);
					//Check if results are new enough
					$selecteddate = $_GET['q1'];
					$today = date("d-M-Y");
					$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
					$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
					if ($actualdiff<$diff) {
					if ($tmpRow==$studentNumber[$textrow]) {
						if ($results_split[4]<>"") { $textanswer = "High Jump Response: " . $results_split[4]; }  //Change these numbers to the location of the text response
						else
						{$textanswer = "No response given by this student"; }
					}
					}
			}
		endforeach;
	}
	$numProbs = $probNum;
	echo "</tr><tr><td>Chapter 6: High Jump</td>";
	echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs - 1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	//Add one <td> for as many problems less than 6
	echo "<td>N/A</td>";
	echo "<td>N/A</td>";
	echo "<td><button onclick='updateData(\"highjump\")'>Show another response</button>";



    //Running Speed Grading
    //Grab all of the Running Speed, not depending on the student
    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'Running Speed'
                ORDER BY User_ID, Question";
    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $runningSpeedOutputs = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $runningSpeedStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";
    for($i = 0; $i < count($runningSpeedOutputs); $i++) {
        if($tmpUserID != "" && $runningSpeedOutputs[$i]["User_ID"] != $tmpUserID) {
            $runningSpeedStr =  $runningSpeedStr .  "4;;" . $lastTimeStamp;
            array_push($rows, $runningSpeedStr);
            $runningSpeedStr = "";
            $lastTimeStamp = "";
        }
        if($runningSpeedOutputs[$i]["Is_Correct"]) {
            $runningSpeedStr = $runningSpeedStr . "Correct";
        }
        $runningSpeedStr = $runningSpeedStr . $runningSpeedOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $runningSpeedOutputs[$i]["Time_Stamp"];
        $tmpUserID = $runningSpeedOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
    //Running Speed results Multiple Choice
    for ($probNum = 0; $probNum <= 3; $probNum++) {
		$numStudents = 0;
		$tmpRow = 0;
		$numberCorrect = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
				$results_string = $row;
				$results_split = explode(";;", $results_string);
				//Check if results are new enough
				$selecteddate = $_GET['q1'];
				$today = date("d-M-Y");
				$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
				$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
				if ($actualdiff<$diff) {
					$studentNumber[$numStudents] = $tmpRow;
					$numStudents = $numStudents + 1;
					if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
					if (substr($results_split[$probNum], 0, -1) == "Correct") {
							$numberCorrect++;
						}
					}
				}
			}
		endforeach;
        array_push($numCorrect, $numberCorrect);
	}
	$textrow = rand(0,$numStudents-1);
	$tmpRow = 0;
	if ($whichQuiz=="5speeds") {
		$textrow = rand(0,$numStudents-1);
		$tmpRow = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
					$results_string = $row;
					$results_split = explode(";;", $results_string);
					//Check if results are new enough
					$selecteddate = $_GET['q1'];
					$today = date("d-M-Y");
					$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
					$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
					if ($actualdiff<$diff) {
					if ($tmpRow==$studentNumber[$textrow]) {
						if ($results_split[4]<>"") { $textanswer = "Running Response: " . $results_split[4]; }  //Change these numbers to the location of the text response
						else
						{$textanswer = "No response given by this student"; }
					}
					}
				}
			endforeach;
		}
	$numProbs = $probNum;
	echo "</tr><tr><td>Chapter 9: Running</td>";
	echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs - 1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	//Add one <td> for as many problems less than 6
	echo "<td>N/A</td>";
	echo "<td>N/A</td>";
	echo "<td><button onclick='updateData(\"5speeds\")'>Show another response</button>";


    //Gymnast Spin Grading
    //Grab all of the Gymnast Spin, not depending on the student
    $query = "SELECT User_ID, Question, User_Input, Type, Is_Correct, Time_Stamp
                FROM Users_Answers
                WHERE Chapter_Name = 'Gymnast Spin'
                ORDER BY User_ID, Question";
    try
    {
      $result = $db->prepare($query);
      $result->execute();
      $gymnastSpinOutputs = $result->fetchAll(PDO::FETCH_ASSOC);
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }
    $rows = array();
    $gymnastSpinStr = "";
    $lastTimeStamp = "";
    $tmpUserID = "";
    for($i = 0; $i < count($gymnastSpinOutputs); $i++) {
        if($tmpUserID != "" && $gymnastSpinOutputs[$i]["User_ID"] != $tmpUserID) {
            $gymnastSpinStr =  $gymnastSpinStr .  "6;;" . $lastTimeStamp;
            array_push($rows, $gymnastSpinStr);
            $gymnastSpinStr = "";
            $lastTimeStamp = "";
        }
        if($gymnastSpinOutputs[$i]["Is_Correct"]) {
            $gymnastSpinStr = $gymnastSpinStr . "Correct";
        }
        $gymnastSpinStr = $gymnastSpinStr . $gymnastSpinOutputs[$i]["User_Input"] . ";;";
        $lastTimeStamp = $gymnastSpinOutputs[$i]["Time_Stamp"];
        $tmpUserID = $gymnastSpinOutputs[$i]["User_ID"];
    }
    //Instantiate arrays for ??
	$numCorrect = array();
	$studentNumber = array();
    //
	$whichQuiz = $_GET['q2'];
    //Gymnast Spin results Multiple Choice
    for ($probNum = 0; $probNum <= 5; $probNum++) {
		$numStudents = 0;
		$tmpRow = 0;
        $numberCorrect = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
				$results_string = $row;
				$results_split = explode(";;", $results_string);
				//Check if results are new enough
				$selecteddate = $_GET['q1'];
				$today = date("d-M-Y");
				$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
				$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
				if ($actualdiff<$diff) {
					$studentNumber[$numStudents] = $tmpRow;
					$numStudents = $numStudents + 1;
					if ($results_split[$probNum] == "A" or "B" or "C" or "D" or "CorrectA"  or "CorrectB"  or "CorrectC"  or "CorrectD") {
					if (substr($results_split[$probNum], 0, -1) == "Correct") {
							$numberCorrect++;
						}
					}
				}
			}
		endforeach;
        array_push($numCorrect, $numberCorrect);
	}
	$textrow = rand(0,$numStudents-1);
	$tmpRow = 0;
	if ($whichQuiz=="gymnastspin") {
		$textrow = rand(0,$numStudents-1);
		$tmpRow = 0;
		foreach($rows as $row):
			$tmpRow=$tmpRow+1;
			if ($row != "" ) {
					$results_string = $row;
					$results_split = explode(";;", $results_string);
					//Check if results are new enough
					$selecteddate = $_GET['q1'];
					$today = date("d-M-Y");
					$diff = (strtotime($today) - strtotime($selecteddate))/3600/24;
					$actualdiff = (strtotime($today) - strtotime(end($results_split)))/3600/24;
					if ($actualdiff<$diff) {
					if ($tmpRow==$studentNumber[$textrow]) {
						if ($results_split[6]<>"") { $textanswer = "Gymnast Spin Response: " . $results_split[6]; }  //Change these numbers to the location of the text response
						else
						{$textanswer = "No response given by this student"; }
					}
					}
				}
			endforeach;
		}
	$numProbs = $probNum;
	echo "</tr><tr><td>Chapter 10: Gymnast Spin</td>";
	echo "<td>" . $numStudents . "</td>";
	for ($x = 0; $x <= $numProbs - 1; $x++) {
		$idTemp = $x+1;
        if($numStudents == 0) {
                $numStudents = 1;
        }
		echo "<td id='prob" . $idTemp . "'>" . number_format($numCorrect[$x]/$numStudents*100) . "</td>";
	}
	//Add one <td> for as many problems less than 6
	echo "<td><button onclick='updateData(\"gymnastspin\")'>Show another response</button>";
	//End of section
	echo "</tr></table>";
    if($textanswer != "") {
        echo $textanswer;
    }
?>