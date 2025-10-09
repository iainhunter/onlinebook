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

$columnArr = ["A","B","C","D","E","F","G",0];

  	//Read your session (if it is set)
  	$data = htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8');
	$answer1 = $_GET['q1'];
	$answer2 = $_GET['q2'];
	$answer3 = $_GET['q3'];
	$answer4 = $_GET['q4'];
	$answer5 = $_GET['q5'];
	$answer6 = $_GET['q6'];
	$answer7 = $_GET['q7'];
	$numQuestions = 6;


	// Create connection
	$conn = mysqli_connect($servername, $username, $password, $dbname);
	
	if (!$conn) {
		die('Could not connect: ' . mysqli_error($conn));
	}

	if ($answer1=="E") {$answer1="CorrectE";}
	if ($answer2=="A") {$answer2="CorrectA";}
	if ($answer3=="D") {$answer3="CorrectD";}
	if ($answer4=="C") {$answer4="CorrectC";}
	if ($answer5=="A") {$answer5="CorrectA";}
	if ($answer6=="B") {$answer6="CorrectB";}

	$comma_separated = $answer1 . ";;" . $answer2 . ";;" . $answer3 . ";;" . $answer4 . ";;" . $answer5 . ";;" . $answer6;
	echo($comma_separated);
	date_default_timezone_set("America/Denver");

	$comma_separated = $answer1 . ";;" . $answer2 . ";;" . $answer3 . ";;" . $answer4 . ";;" . $answer5 . ";;" . $answer6 . ";;" . $answer7 . ";;" . $numQuestions . ";;" . date("d-M-Y");
	$sql = "UPDATE Users SET resultsVolley='" . $comma_separated .  "' WHERE username = '" . $data . "'";
	$result = $conn->query($sql);
		
mysql_close($conn);

?>