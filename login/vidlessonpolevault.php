<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Video Lesson</title>
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
	<script type="text/javascript" src="js/VideoFrame.min.js"></script>
	<link href="css/videoquiz.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    <script src="https://www.w3schools.com/lib/w3.js"></script>
</head>
<style>
	.grid-container {
	  display: grid;
	  grid-template-columns: auto auto auto auto auto;
	  padding: 3px;
	  max-width: 720px;
	}
	.grid-item {
	  padding: 12px;
	  text-align: center;
	}
	</style>
<body>

		<div id="acctinfo"></div>
	
	<!-- Fixed at top -->
	 <div style="float:left; width: 720px">
	 <div style="height:800px;">
		 
		 <h1>Video Application: Chapter 5 - Pole Vault</h1>
	<video border="1" controls height="auto" style="max-width: 720px;" id="video"> 
		<source src="movies/mpvKendricksS595xxo.mp4" type="video/mp4">
		<source src="movies/mpvKendricksS595xxo.webm" type="video/webm">
	</video>
	
	<div class="grid-container">
		<div class="grid-item"><button id="Q1">Image for Question 1</button></div>
		<div class="grid-item"><button id="Q2">Image for Question 2</button></div>  
		<div class="grid-item"><button id="Q3">Image for Question 3</button></div>
		<div class="grid-item"><button id="Q4">Image for Question 4</button></div>
		<div class="grid-item"><button id="submitbutton" onclick="gradeQuiz()">Submit</button></div>
		
	 </div>
	 </div>
	</div>
	 
	

	
	
	 <!--  Scrollable  -->
	 <div style="background-color: white; float: right; max-width: 600px; height: auto; overflow:auto;">
		 <h2>Questions:</h2>
		 <ol>
            	<li>
					<h3>The kinetic energy built up in the running start is converted to what other types of energy throughout the vault?</h3>
					<div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
                    <label for="question-1-answers-A">A) Magnetic and electrical <span id="q1A" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
                    <label for="question-1-answers-B">B) Gravitational and electrical <span id="q1B" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
                    <label for="question-1-answers-C">C) Strain and chemical <span id="q1C" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
                    <label for="question-1-answers-D">D) Gravitational and strain <span id="q1D" value=""><span></label></div>
               </li>
                
                <li>
                    <h3>If Sam (170 lb) is going at 10m/s the instant before the pole touches the ground, how much KE does he have?</h3>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
                    <label for="question-2-answers-A">A) 7727 J <span id="q2A" value=""><span></label></div>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
                    <label for="question-2-answers-B">B) 3864 J <span id="q2B" value=""><span></label></div>
                	<div><input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
                    <label for="question-2-answers-C">C) 0 J <span id="q2C" value=""><span></label></div>
                	<div><input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
                    <label for="question-2-answers-D">D) -3864 J <span id="q2D" value=""><span></label></div>
                </li>
	
                <li>
                    <h3>If Sam was to complete a second vault and the pole bent twice as far as in this example, how would the strain energy be affected? Hint: look at the equation for strain energy.</h3>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
                    <label for="question-3-answers-A">A) Strain energy would decrease by a factor of 2 <span id="q3A" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
                    <label for="question-3-answers-B">B) Strain energy would increase by a factor of 2 <span id="q3B" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
                    <label for="question-3-answers-C">C) Strain energy would decrease by a factor of 4 <span id="q3C" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
                    <label for="question-3-answers-D">D) Strain energy would not be affected <span id="q3D" value=""><span></label></div>
                </li>
                
                <li>
					<h3>Assuming there are no external forces except gravity, how does the total amount of mechanical energy compare at this point to the instant after take-off (ignore and energy lost as heat)?</h3>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
					<label for="question-4-answers-A">A) Total energy is the same <span id="q4A" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
					<label for="question-4-answers-B">B) Total energy is increased <span id="q4B" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
					<label for="question-4-answers-C">C) Total energy is decreased <span id="q4C" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
					<label for="question-4-answers-D">D) Total energy has dropped to zero <span id="q4D" value=""><span></label></div>
                </li>
                
                <li>
					<h3>What happens to the total mechanical energy when the athlete hits the mat and comes to a stop?</h3>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-A" value="A" />
                    <label for="question-5-answers-A">A) Mechanical Energy goes to zero as the mat performs negative work on the athlete <span id="q5A" value=""><span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-B" value="B" />
                    <label for="question-5-answers-B">B) Mechanical Energy increases as the mat performs positive work on the athlete <span id="q5B" value=""><span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-C" value="C" />
                    <label for="question-5-answers-C">C) Mechanical Energy is preserved inside the mat <span id="q5C" value=""><span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-D" value="D" />
                    <label for="question-5-answers-D">D) Mechanical Energy does not change <span id="q5D" value=""><span></label></div>
                </li>

				
				<li>
                    <h3>Describe the transitions of energy from initial contact of the pole with the ground until coming to a stop in the pit.</<h3>
                    <div><textarea name="question-6-answers" id="question-6-answers-A" value=""></textarea></div>
				</li>
	 
            </ol>
	</div>
	

<script>
	

	
	console.log("IloveyouRebecca!!!");
	
	
	
$('#Q1').click(function(){
	video.video.currentTime=8;
	video.video.pause();
})
	
$('#Q2').click(function(){
	video.video.currentTime=10.2;
	video.video.pause();
})
$('#Q3').click(function(){
	video.video.currentTime=16;
	video.video.pause();
})
$('#Q4').click(function(){
	video.video.currentTime=27;
	video.video.pause();
})
	
var currentFrame = $('#currentFrame');
var video = VideoFrame({id : 'video', frameRate: 10, callback : function(frame) {
	currentFrame.html(frame);
	}
});
	
	function gradeQuiz() {
		console.log("Started");
		var q1 = "O";
		var q2 = "O";
		var q3 = "O";
		var q4 = "O";
		var q5 = "O";

		var answers = new Array();
		
		if (document.getElementById("question-1-answers-A").checked) {q1="A";}
		if (document.getElementById("question-1-answers-B").checked) {q1="B";}
		if (document.getElementById("question-1-answers-C").checked) {q1="C";}
		if (document.getElementById("question-1-answers-D").checked) {q1="D";}

		if (document.getElementById("question-2-answers-A").checked) {q2="A";}
		if (document.getElementById("question-2-answers-B").checked) {q2="B";}
		if (document.getElementById("question-2-answers-C").checked) {q2="C";}
		if (document.getElementById("question-2-answers-D").checked) {q2="D";}

		if (document.getElementById("question-3-answers-A").checked) {q3="A";}
		if (document.getElementById("question-3-answers-B").checked) {q3="B";}
		if (document.getElementById("question-3-answers-C").checked) {q3="C";}
		if (document.getElementById("question-3-answers-D").checked) {q3="D";}
		
		if (document.getElementById("question-4-answers-A").checked) {q4="A";}
		if (document.getElementById("question-4-answers-B").checked) {q4="B";}
		if (document.getElementById("question-4-answers-C").checked) {q4="C";}
		if (document.getElementById("question-4-answers-D").checked) {q4="D";}
		
		if (document.getElementById("question-5-answers-A").checked) {q5="A";}
		if (document.getElementById("question-5-answers-B").checked) {q5="B";}
		if (document.getElementById("question-5-answers-C").checked) {q5="C";}
		if (document.getElementById("question-5-answers-D").checked) {q5="D";}
		
		var q6 = document.getElementById("question-6-answers-A").value;
		
		console.log(q1 + "," +q2 + "," + q3 + "," + q4 + "," + q5 + "," + q6);
		
			$.ajax({
				type: "GET",
				url: "php/gradepolevault.php?q1=" + q1 + "&q2=" +q2 + "&q3=" + q3 + "&q4=" + q4 + "&q5=" + q5
 + "&q6=" + q6,	
				async: false,
				success: function(data){
					answers = data.split(";;");
					console.log(answers);
				}
			});
		
		var elem1 = document.createElement("img");
		elem1.src = 'http://biomechanics.byu.edu/onlinebook/quiz/check.png';
		var elem2 = document.createElement("img");
		elem2.src = 'http://biomechanics.byu.edu/onlinebook/quiz/check.png';
		var elem3 = document.createElement("img");
		elem3.src = 'http://biomechanics.byu.edu/onlinebook/quiz/check.png';
		var elem4 = document.createElement("img");
		elem4.src = 'http://biomechanics.byu.edu/onlinebook/quiz/check.png';
		var elem5 = document.createElement("img");
		elem5.src = 'http://biomechanics.byu.edu/onlinebook/quiz/check.png';

		$("#q1A").text(" ");
		$("#q1B").text(" ");
		$("#q1C").text(" ");
		$("#q1D").text(" ");
		
		$("#q2A").text(" ");
		$("#q2B").text(" ");
		$("#q2C").text(" ");
		$("#q2D").text(" ");
		
		$("#q3A").text(" ");
		$("#q3B").text(" ");
		$("#q3C").text(" ");
		$("#q3D").text(" ");
		
		$("#q4A").text(" ");
		$("#q4B").text(" ");
		$("#q4C").text(" ");
		$("#q4D").text(" ");
		
		$("#q5A").text(" ");
		$("#q5B").text(" ");
		$("#q5C").text(" ");
		$("#q5D").text(" ");
		
		if (answers[0]=="CorrectA")	{ document.getElementById("q1A").appendChild(elem1); }
		if (answers[0]=="CorrectB")	{ document.getElementById("q1B").appendChild(elem1); }
		if (answers[0]=="CorrectC")	{ document.getElementById("q1C").appendChild(elem1); }
		if (answers[0]=="CorrectD")	{ document.getElementById("q1D").appendChild(elem1); }
		
		if (answers[1]=="CorrectA") { document.getElementById("q2A").appendChild(elem2); }
		if (answers[1]=="CorrectB") { document.getElementById("q2B").appendChild(elem2); }
		if (answers[1]=="CorrectC") { document.getElementById("q2C").appendChild(elem2); }
		if (answers[1]=="CorrectD") { document.getElementById("q2D").appendChild(elem2); }
		
		if (answers[2]=="CorrectA") { document.getElementById("q3A").appendChild(elem3); }
		if (answers[2]=="CorrectB") { document.getElementById("q3B").appendChild(elem3); }
		if (answers[2]=="CorrectC") { document.getElementById("q3C").appendChild(elem3); }
		if (answers[2]=="CorrectD") { document.getElementById("q3D").appendChild(elem3); }
		
		if (answers[3]=="CorrectA") { document.getElementById("q4A").appendChild(elem4); }
		if (answers[3]=="CorrectB") { document.getElementById("q4B").appendChild(elem4); }
		if (answers[3]=="CorrectC") { document.getElementById("q4C").appendChild(elem4); }
		if (answers[3]=="CorrectD") { document.getElementById("q4D").appendChild(elem4); }
		
		if (answers[4]=="CorrectA") { document.getElementById("q5A").appendChild(elem5); }
		if (answers[4]=="CorrectB") { document.getElementById("q5B").appendChild(elem5); }
		if (answers[4]=="CorrectC") { document.getElementById("q5C").appendChild(elem5); }
		if (answers[4]=="CorrectD") { document.getElementById("q5D").appendChild(elem5); }
	}
	

		</script>	

</body>
						
						<?php 

    // First we execute our common code to connection to the database and start the session 
    require("common.php"); 
    include ("ChromePhp.php");
	//ChromePhp::log("REBECCA IN JAPAN!!");
						
    // At the top of the page we check to see whether the user is logged in or not 
    if(empty($_SESSION['user'])) 
    { 
        // If they are not, we redirect them to the login page. 
        header("Location: login/login.php"); 
         
        // Remember that this die statement is absolutely critical.  Without it, 
        // people can view your members-only content without logging in. 
        die("Redirecting to login.php"); 
    } 

	session_start();

	$tmpusername = $_SESSION['user']['Username'];

	
	//Check date of purchase
	//ChromePhp::log("Welcome: " . $_SESSION['user']['Fname']);
	//ChromePhp::log("Your access code was used to register on: " . $_SESSION['user']['Register_Date']);
	$regdate = strtotime($_SESSION['user']['Register_Date']);
	$days = 366 - (time() - $regdate)/24/3600;
	//ChromePhp::log("Days left on purchase code: " . intval($days));

	$expiredate = date("d/M/Y", $regdate+365*24*3600);
	$dateformatted = date("d/M/Y", $regdate);
	if ($days<0) {
		$divString = "<script>document.getElementById('acctinfo').innerHTML = 'Welcome: " . $_SESSION['user']['lname'] . "<br>Your access code was used to register on " . $dateformatted . "<br>Your access code expired on " . $expiredate . "<br>You can purchase another code and enter it on this page to renew your account for another year.'</script>";
	}
	else
	{
		$divString = "<script>document.getElementById('acctinfo').innerHTML = 'Welcome: " . $_SESSION['user']['lname'] . "<br>Your access code was used to register on: " . $dateformatted . "<br>Your access code will expire in " . $days . "on " . $expiredate . "'</script>";
	}
	echo($divString);
	?>
						
</html>
