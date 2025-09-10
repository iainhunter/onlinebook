<?php

    // First we execute our common code to connection to the database and start the session 
    require("login/common.php"); 
     
    // At the top of the page we check to see whether the user is logged in or not 
    if(empty($_SESSION['user'])) 
    { 
        // If they are not, we redirect them to the login page. 
        header("Location: login/login.php"); 
         
        // Remember that this die statement is absolutely critical.  Without it, 
        // people can view your members-only content without logging in. 
        die("Redirecting to login.php"); 
    } 
     
    // Everything below this point in the file is secured by the login system 
     
    // We can display the user's username to them by reading it from the session array.  Remember that because 
    // a username is user submitted content we must use htmlentities on it before displaying it to the user. 
?>

<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Video Lesson</title>
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
	<script type="text/javascript" src="js/VideoFrame.min.js"></script>
	<link href="css/videoquiz.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    
    <script src="js/w3.js"></script>
</head>
<style>
	.grid-container {
	  display: grid;
	  grid-template-columns: auto auto auto auto auto auto;
	  padding: 3px;
	  max-width: 720px;
	}
	.grid-item {
	  padding: 12px;
	  text-align: center;
	}
	</style>
<body>

	
	<!-- Fixed at top -->
	 <div style="float:left; width: 720px">
	 <div style="height:800px;">
		 
		 <h1>Video Application: Chapter 10 - Volleyball Serve</h1>
	<video border="1" controls height="auto" style="max-width: 720px;" id="video"> 
		<source src="movies/hendersonj844.mp4" type="video/mp4">
		<source src="movies/hendersonj844.webm" type="video/webm">
	</video>
	
	<div class="grid-container">
		<div class="grid-item"><button id="Q1">Image for Questions 1 &amp; 2</button></div>
		<div class="grid-item"><button id="Q3">Image for Questions 3 &amp; 4</button></div>  
		<div class="grid-item"><button id="Q5">Image for Questions 5 &amp; 6</button></div>
		<div class="grid-item"><button id="submitbutton" onclick="gradeQuiz()">Submit</button></div>
		
	 </div>
	 </div>
	 </div>
	 
	 <!--  Scrollable  -->
	 <div style="background-color: white; float: right; max-width: 600px; height: auto; overflow:auto;">
		 <div id="info"></div>
         <h2>Questions:</h2>
		 <ol>
            	<li>
					<h3>At this point in time, what is exerting a force on the volleyball?</h3>
					<div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
                    <label for="question-1-answers-A">A) Gravity <span id="q1A" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
                    <label for="question-1-answers-B">B) Air molecules <span id="q1B" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
                    <label for="question-1-answers-C">C) Player’s force from the serve <span id="q1C" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
                    <label for="question-1-answers-D">D) All of the above <span id="q1D" value=""><span></label></div>
					<div><input type="radio" name="question-1-answers" id="question-1-answers-E" value="E" />
                    <label for="question-1-answers-E">E) Only A and B <span id="q1E" value=""><span></label></div>
               </li>
                
                <li>
                    <h3>The Magnus Effect will affect the flight of this volleyball.</h3>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
                    <label for="question-2-answers-A">A) True <span id="q2A" value=""><span></label></div>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
                    <label for="question-2-answers-B">B) False <span id="q2B" value=""><span></label></div>
                </li>
	
                <li>
                    <h3>At this point the volley ball has topspin. How will the velocity of the air molecules above and below the ball be affected?</h3>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
                    <label for="question-3-answers-A">A) No change in air molecule velocity above or below. <span id="q3A" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
                    <label for="question-3-answers-B">B) Air above and below will increase in velocity. <span id="q3B" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
                    <label for="question-3-answers-C">C) Air below will decrease in velocity, air above will increase in velocity. <span id="q3C" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
                    <label for="question-3-answers-D">D) Air below will increase in velocity, air above will decrease in velocity. <span id="q3D" value=""><span></label></div>
                </li>
                
                <li>
					<h3>According to Bernoulli’s principle, if the ball has topspin, is the lateral force greater above or below the volleyball?</h3>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
					<label for="question-4-answers-A">A) Lateral force is equal above and below the ball. <span id="q4A" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
					<label for="question-4-answers-B">B) Lateral force is greater below the ball which will cause a lift force on the ball. <span id="q4B" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
					<label for="question-4-answers-C">C) Lateral force is greater above the ball because air molecules are moving slower than below the ball. <span id="q4C" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
					<label for="question-4-answers-D">D) Lateral force is greater above the ball because air molecules are moving faster than below the ball. <span id="q4D" value=""><span></label></div>
                </li>
                
                <li>
					<h3>Calculate the drag force. Coefficient of drag=0.17, frontal area=0.035m<sup>2</sup>, air density=1.115kg m<sup>2</sup>/s, velocity=29.5m/s<sup>2</sup></h3>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-A" value="A" />
                    <label for="question-5-answers-A">A) 2.9N <span id="q5A" value=""></span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-B" value="B" />
                    <label for="question-5-answers-B">B) 29N <span id="q5B" value=""></span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-C" value="C" />
                    <label for="question-5-answers-C">C) 5.8N <span id="q5C" value=""></span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-D" value="D" />
                    <label for="question-5-answers-D">D) 58N <span id="q5D" value=""></span></label></div>
                </li>
            
				<li>
                    <h3>Which alteration to this example would increase the drag force experienced by the volleyball?</h3>
                    <div><input type="radio" name="question-6-answers" id="question-6-answers-A" value="A" />
                    <label for="question-6-answers-A">A) Moving to a location of higher altitude <span id="q6A" value=""></span></label></div>
                    <div><input type="radio" name="question-6-answers" id="question-6-answers-B" value="B" />
                    <label for="question-6-answers-B">B) Hitting the ball with more force <span id="q6B" value=""></span></label></div>
                    <div><input type="radio" name="question-6-answers" id="question-6-answers-C" value="C" />
                    <label for="question-6-answers-C">C) Using a volleyball made of a slicker material <span id="q6C" value=""></span></label></div>
                    <div><input type="radio" name="question-6-answers" id="question-6-answers-D" value="D" />
                    <label for="question-6-answers-D">D) Playing in Mexico City (high elevation) <span id="q6D" value=""></span></label></div>
					<div><input type="radio" name="question-6-answers" id="question-6-answers-E" value="E" />
                    <label for="question-6-answers-E">E) Playing in Amazon Rainforest (extreme humidity) <span id="q6E" value=""></span></label></div>
                </li>
				
				<li>
                    <h3>What adjustments could a volleyball server make when playing in a location with lower air density?</<h3>
                    <div><textarea name="question-7-answers" id="question-7-answers-A" value=""></textarea></div>
				</li>
	 
            </ol>
	</div>
	

<script>
	
$('#Q1').click(function(){
	video.video.currentTime=32/10;
	video.video.pause();
})
	
$('#Q2').click(function(){
	video.video.currentTime=32/10;
	video.video.pause();
})
$('#Q3').click(function(){
	video.video.currentTime=86/10;
	video.video.pause();
})
$('#Q4').click(function(){
	video.video.currentTime=86/10;
	video.video.pause();
})
$('#Q5').click(function(){
	video.video.currentTime=134/10;
	video.video.pause();
})
$('#Q6').click(function(){
	video.video.currentTime=134/10;
	video.video.pause();
})
	
var currentFrame = $('#currentFrame');
var video = VideoFrame({id : 'video', frameRate: 10, callback : function(frame) {
	currentFrame.html(frame);
	}
});
	
	function gradeQuiz() {
		console.log("Started");
		
    $(document).ajaxError(function (event, jqxhr, settings, exception) {
        if (jqxhr.status == 401) {
            openLogDialog();
        }
        else {
			
			alert("Sorry. Your browser has logged you out due to inactivity. Click ok to return to the log in page and try again."); window.location = "http://biomechanics.byu.edu/onlinebook/login/login.php";

        }
    });	
		var q1 = "O";
		var q2 = "O";
		var q3 = "O";
		var q4 = "O";
		var q5 = "O";
		var q6 = "O";

		var answers = new Array();
		
		if (document.getElementById("question-1-answers-A").checked) {q1="A";}
		if (document.getElementById("question-1-answers-B").checked) {q1="B";}
		if (document.getElementById("question-1-answers-C").checked) {q1="C";}
		if (document.getElementById("question-1-answers-D").checked) {q1="D";}
		if (document.getElementById("question-1-answers-E").checked) {q1="E";}

		if (document.getElementById("question-2-answers-A").checked) {q2="A";}
		if (document.getElementById("question-2-answers-B").checked) {q2="B";}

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
		
		if (document.getElementById("question-6-answers-A").checked) {q6="A";}
		if (document.getElementById("question-6-answers-B").checked) {q6="B";}
		if (document.getElementById("question-6-answers-C").checked) {q6="C";}
		if (document.getElementById("question-6-answers-D").checked) {q6="D";}
		if (document.getElementById("question-6-answers-E").checked) {q6="E";}
		
		var q7 = document.getElementById("question-7-answers-A").value;
		
		console.log(q1 + "," +q2 + "," + q3 + "," + q4 + "," + q5 + "," + q6 + "," + q7);
		
			$.ajax({
				type: "GET",
				url: "php/gradevolley.php?q1=" + q1 + "&q2=" +q2 + "&q3=" + q3 + "&q4=" + q4 + "&q5=" + q5
 + "&q6=" + q6 + "&q7=" + q7,	
				async: false,
				success: function(data){
					answers = data.split(";;");
					//answers[0] = answers[0].substr(2,answers[0].length-2)
					console.log(answers);
				}
			});
		
		var elem1 = document.createElement("img");
		elem1.src = 'quiz/check.png';
		var elem2 = document.createElement("img");
		elem2.src = 'quiz/check.png';
		var elem3 = document.createElement("img");
		elem3.src = 'quiz/check.png';
		var elem4 = document.createElement("img");
		elem4.src = 'quiz/check.png';
		var elem5 = document.createElement("img");
		elem5.src = 'quiz/check.png';
		var elem6 = document.createElement("img");
		elem6.src = 'quiz/check.png';
		$("#q1A").text(" ");
		$("#q1B").text(" ");
		$("#q1C").text(" ");
		$("#q1D").text(" ");
		$("#q1E").text(" ");
		
		$("#q2A").text(" ");
		$("#q2B").text(" ");
		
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
		
		$("#q6A").text(" ");
		$("#q6B").text(" ");
		$("#q6C").text(" ");
		$("#q6D").text(" ");
		$("#q6E").text(" ");
		
		if (answers[0]=="CorrectA")	{ document.getElementById("q1A").appendChild(elem1); }
		if (answers[0]=="CorrectB")	{ document.getElementById("q1B").appendChild(elem1); }
		if (answers[0]=="CorrectC")	{ document.getElementById("q1C").appendChild(elem1); }
		if (answers[0]=="CorrectD")	{ document.getElementById("q1D").appendChild(elem1); }
		if (answers[0]=="CorrectE")	{ document.getElementById("q1E").appendChild(elem1); }
		
		if (answers[1]=="CorrectA") { document.getElementById("q2A").appendChild(elem2); }
		if (answers[1]=="CorrectB") { document.getElementById("q2B").appendChild(elem2); }
		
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
		
		if (answers[5]=="CorrectA") { document.getElementById("q6A").appendChild(elem6); }
		if (answers[5]=="CorrectB") { document.getElementById("q6B").appendChild(elem6); }
		if (answers[5]=="CorrectC") { document.getElementById("q6C").appendChild(elem6); }
		if (answers[5]=="CorrectD") { document.getElementById("q6D").appendChild(elem6); }
		if (answers[5]=="CorrectE") { document.getElementById("q6E").appendChild(elem6); }
        
        document.getElementById("info").innerHTML = '<div class=welcome>Results have been submitted</div>';
	}
	</script>
	
	
</body>
                                                
<?php 
    require("login/common.php"); 
    include ("login/ChromePhp.php");
    if(empty($_SESSION['user'])) {
        header("Location: login/login.php"); 
        die("Redirecting to login.php"); 
    } 
	session_start();
                        
	if (strlen($_SESSION['user']['resultsVolley']) < 3) {
		$divString = "<script>document.getElementById('info').innerHTML = 'Welcome: " . $_SESSION['user']['fname'] . "<br>You have not completed this Video Quiz yet.'</script>";
	}
	else
	{
    for ($i = strlen($_SESSION['user']['resultsVolley']); $i >= 1; $i--) {
        if(substr($_SESSION['user']['resultsVolley'], $i, 1) == ";") {
            $charnum = $i;
            break;
        }
    } 
        
        $compdate = substr($_SESSION['user']['resultsVolley'], $charnum - substr($_SESSION['user']['resultsVolley']) + 1);
		$divString = "<script>document.getElementById('info').innerHTML = '<div class=welcome" . ">Welcome " . $_SESSION['user']['fname'] . ", you completed this quiz on " . $compdate . "</div>'</script>";
            
	}

	echo($divString);
?>
</html>
