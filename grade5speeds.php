<?php

    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
	include ("../ChromePhp.php");

    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {
        // If they are not, we redirect them to the login page.
        header("Location: ../login/login.php");
        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to login.php");
    }

$columnArr = ["A","B","C","D","E","F","G",0];

  	//Read your session (if it is set)
  	$data = htmlentities($_SESSION['user']['User_ID'], ENT_QUOTES, 'UTF-8');
    $continue = true;
	$numQuestions = 6;
    $answer = [];
	for ($i=0; $i <= $numQuestions; $i++) {
		$qnum = $i +1;
		$answer[$i] = $_GET['q' . $qnum];
		  if (!in_array($answer[$i], $columnArr)) {
			  $continue = false; 
			  echo ("answer: " . $answer[$i] . "  prob#: " . $i . $continue . "  ");}
	}


	if ($answer[0]=="B") {$answer1="CorrectB"; $answer1Correct=1;}
      else{$answer1Correct = 0;}
	if ($answer[1]=="A") {$answer2="CorrectA"; $answer2Correct=1;}
      else{$answer2Correct = 0;}
  if ($answer[2]=="C") {$answer3="CorrectC"; $answer3Correct=1;}
      else{$answer3Correct = 0;}
  if ($answer[3]=="B") {$answer4="CorrectB"; $answer4Correct=1;}
      else{$answer4Correct = 0;}


    $isCorrect[0] = $answer1Correct;
    $isCorrect[1] = $answer2Correct;
    $isCorrect[2] = $answer3Correct;
    $isCorrect[3] = $answer4Correct;

	$comma_separated = $answer1 . ";;" . $answer2 . ";;" . $answer3 . ";;" . $answer4;
	echo($comma_separated);
	date_default_timezone_set("America/Denver");

  // done only if there is originially nothing in the column: User_Input
  $queriesInsert = [];
echo("Numquestions: " . $numQuestions); 

  for ($i=1; $i <= $numQuestions; $i++) {
    $j = $i -1;
    $text = $answer[$j];
    array_push($queriesInsert, "INSERT INTO Users_Answers (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp) VALUES ('" . $data . "', 1, 'Running Speed', '". $i ."', '" . $text . "', " . $isCorrect[$j] . ", 'MC', '" . date('d-M-Y') . "')");
  }
	echo("INSERT INTO Users_Answers (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp) VALUES ('" . $data . "', 1, 'Running Speed', '". $i ."', '" . $text . "', " . $isCorrect[$j] . ", 'MC', '" . date('d-M-Y') . "')");

  // done only if there is originially something in the column: User_Input
	if ($continue == true) {
  $queriesUpdate = [];
  for ($i=1; $i <= $numQuestions; $i++) {
    $j = $i - 1;
    $text = $answer[$j];
    array_push($queriesUpdate, "UPDATE Users_Answers SET User_Input = '". $text ."', Is_Correct = " . $isCorrect[$j] . ", Type = 'MC', Time_Stamp = '" . date('d-M-Y') . "' WHERE User_ID = '" . $data . "' AND Chapter_Name = 'Running Speed' AND Question = '". $i ."' ");
  }

  // open db connection
  $conn = mysqli_connect($host, $username, $password, $dbname);
  if (!$conn) die('Could not connect: ' . mysqli_error($conn));

  for ($i=1;$i <= $numQuestions; $i++) {
    $j = $i - 1;
    $sql = "SELECT User_Input FROM Users_Answers WHERE User_ID = '" . $data . "' AND Chapter_Name = 'Running Speed' AND Question = '". $i ."' ";
    $result = $conn->query($sql);

    // checks which query to run insert or update
    if ($result->num_rows > 0) {
      $result = $conn->query($queriesUpdate[$j]);
     // //ChromePhp::log("update: " . $queriesUpdate[$j]);
    } else {
      $result = $conn->query($queriesInsert[$j]);
     // //ChromePhp::log("insert: " . $queriesInsert[$j]);
    }
  }

  $questionNum = $numQuestions + 1;

  //free response code
  $sql = "SELECT User_Input FROM Users_Answers WHERE User_ID = '" . $data . "' AND Chapter_Name = 'Running Speed' AND Question = '". $questionNum ."'";
  $result = $conn->query($sql);

  $freeResponse = $answer[$numQuestions];
  if ($result->num_rows > 0) {
    $sql = "UPDATE Users_Answers SET User_Input = '". $freeResponse ."', Time_Stamp = '" . date('d-M-Y') . "' WHERE User_ID = '" . $data . "' AND Chapter_Name = 'Running Speed' AND Question = '". $questionNum ."' ";
   // //ChromePhp::log($sql);
    $result = $conn->query($sql);
  } else {
    $sql = "INSERT INTO Users_Answers (User_ID, Chapter, Chapter_Name, Question, User_Input, Is_Correct, Type, Time_Stamp) VALUES ('" . $data . "', 1, 'Running Speed', '". $questionNum ."', '" . $freeResponse . "', NULL, 'SA', '" . date('d-M-Y') . "')";
    $result = $conn->query($sql);
  }
	}
  //end connection
  mysqli_close($conn);

?>
