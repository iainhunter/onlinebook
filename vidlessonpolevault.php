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
    // a username is user submitted content we must use htmlentities on it before displaying it to the user.	if((empty($_SERVER["HTTPS"]) || $_SERVER["HTTPS"] !== "on"))

?> 


<!DOCTYPE html>
<html lang="en">

<head>
    <title>Forces</title>
	
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
	<script type="text/javascript" src="js/VideoFrame.min.js"></script>
	<link href="css/videoquiz.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    <script src="js/w3.js"></script>
	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	<style>
		@media (max-width: 1000px) {
			.grid-container  {
			grid-template-areas: 'header' 
			'left'  
			'right' 
			'footer';
		}
			h3 { margin-top: 70px; }
	</style>
	
	<script>
	  window.dataLayer = window.dataLayer || [];
	  function gtag(){dataLayer.push(arguments);}
	  gtag('js', new Date());
	  gtag('config', 'UA-109277761-1');
	</script>

</head>

<body>
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Video Quiz: Pole Vault</p>
		<div id="menubar"></div>
    </div>
	
	
	<div class="left">
				
	<!-- Fixed at top -->
	 <div style="float:left; width: 720px">
	 <div style="height:800px;">
		 
		 <h1>Video Application: Chapter 5 - Pole Vault</h1>
	<video border="1" controls height="auto" style="max-width: 720px;" id="video"> 
		<source src="movies/mpvKendricksS595xxo.mp4" type="video/mp4">
		<source src="movies/mpvKendricksS595xxo.webm" type="video/webm">
	</video>
	
	<div class="grid-container">
		<div class="grid-item"><button class="quizButton" id="Q1">Image for Question 1</button></div>
		<div class="grid-item"><button class="quizButton" id="Q2">Image for Question 2</button></div>  
		<div class="grid-item"><button class="quizButton" id="Q3">Image for Question 3</button></div>
		<div class="grid-item"><button class="quizButton" id="Q4">Image for Question 4</button></div>
		<div class="grid-item"><button id="submitbutton" onclick="gradeQuiz()">Submit</button></div>
		
	 </div>
	 </div>
	</div>
	 </div>
		<div class="middle">
	 <!--  Scrollable  -->
	 <div style="background-color: white; float: right; max-width: 600px; height: auto; overflow:auto;">
		 <div class="info" id="info"></div>
         <h2>Questions:</h2>
		 <div class="info"></div>
		 <ol>
            	<li>
					<h3>The kinetic energy built up in the running start is converted to what other types of energy throughout the vault?</h3>
					<div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
                    <label for="question-1-answers-A">A) Magnetic and electrical <span id="q1A" value=""></span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
                    <label for="question-1-answers-B">B) Gravitational and electrical <span id="q1B" value=""></span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
                    <label for="question-1-answers-C">C) Strain and chemical <span id="q1C" value=""></span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
                    <label for="question-1-answers-D">D) Gravitational and strain <span id="q1D" value=""></span></label></div>
               </li>
                
                <li>
                    <h3>If Sam (170 lb) is going at 10m/s the instant before the pole touches the ground, how much KE does he have?</h3>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
                    <label for="question-2-answers-A">A) 7727 J <span id="q2A" value=""></span></label></div>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
                    <label for="question-2-answers-B">B) 3864 J <span id="q2B" value=""></span></label></div>
                	<div><input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
                    <label for="question-2-answers-C">C) 0 J <span id="q2C" value=""></span></label></div>
                	<div><input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
                    <label for="question-2-answers-D">D) -3864 J <span id="q2D" value=""></span></label></div>
                </li>
	
                <li>
                    <h3>If Sam was to complete a second vault and the pole bent twice as far as in this example, how would the strain energy be affected? Hint: look at the equation for strain energy.</h3>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
                    <label for="question-3-answers-A">A) Strain energy would decrease by a factor of 2 <span id="q3A" value=""></span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
                    <label for="question-3-answers-B">B) Strain energy would increase by a factor of 2 <span id="q3B" value=""></span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
                    <label for="question-3-answers-C">C) Strain energy would increase by a factor of 4 <span id="q3C" value=""></span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
                    <label for="question-3-answers-D">D) Strain energy would not be affected <span id="q3D" value=""></span></label></div>
                </li>
                
                <li>
					<h3>Assuming there are no external forces except gravity, how does the total amount of mechanical energy compare at this point to the instant after take-off (ignore any energy lost as heat)?</h3>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
					<label for="question-4-answers-A">A) Total energy is the same <span id="q4A" value=""></span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
					<label for="question-4-answers-B">B) Total energy is increased <span id="q4B" value=""></span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
					<label for="question-4-answers-C">C) Total energy is decreased <span id="q4C" value=""></span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
					<label for="question-4-answers-D">D) Total energy has dropped to zero <span id="q4D" value=""></span></label></div>
                </li>
                
                <li>
					<h3>What happens to the total mechanical energy when the athlete hits the mat and comes to a stop?</h3>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-A" value="A" />
                    <label for="question-5-answers-A">A) Mechanical Energy goes to zero as the mat performs negative work on the athlete <span id="q5A" value=""></span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-B" value="B" />
                    <label for="question-5-answers-B">B) Mechanical Energy increases as the mat performs positive work on the athlete <span id="q5B" value=""></span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-C" value="C" />
                    <label for="question-5-answers-C">C) Mechanical Energy is preserved inside the mat <span id="q5C" value=""></span></label></div>
                    <div><input type="radio" name="question-5-answers" id="question-5-answers-D" value="D" />
                    <label for="question-5-answers-D">D) Mechanical Energy does not change <span id="q5D" value=""></span></label></div>
                </li>

				
				<li>
                    <h3>Describe the transitions of energy from initial contact of the pole with the ground until coming to a stop in the pit.</<h3>
                    <div><textarea name="question-6-answers" id="question-6-answers-A" value=""></textarea></div>
				</li>
	 
            </ol>
	</div>
	

<script>
	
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
	
	
			//Check previous results
		var receiveddata = [];
		receiveddata.length=0;
		  
	  if (window.XMLHttpRequest) {
		// code for IE7+, Firefox, Chrome, Opera, Safari
		xmlhttp=new XMLHttpRequest();
	  } else { // code for IE6, IE5
		xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");
	  }
	  xmlhttp.onreadystatechange=function() {
		if (this.readyState==4 && this.status==200) {
			console.log(this.responseText);
			receiveddata = this.responseText.split(";;");
			console.log(receiveddata);
			if (receiveddata[receiveddata.length-1].length>2) {
				document.getElementById('info').innerHTML = "<div class='welcome'>You completed this quiz on " + receiveddata[receiveddata.length - 1] + ". Check other <a href=vidlessonsummary.php>quizzes</a></div>";
			}
			else
			{
				document.getElementById('info').innerHTML = "<div class='welcome'>You have not completed this Video Quiz yet. Check other <a href=vidlessonsummary.php>quizzes</a></div>";
			}
		  }
	  }
	  xmlhttp.open("GET","php/checkpolevault.php",true);
	  xmlhttp.send();
	
	
	
	
	
	
	
	
	function gradeQuiz() {
        //Check if session is active
	  if (window.XMLHttpRequest) {
		// code for IE7+, Firefox, Chrome, Opera, Safari
		xmlhttp=new XMLHttpRequest();
	  } else { // code for IE6, IE5
		xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");
	  }
	  xmlhttp.onreadystatechange=function() {
		if (this.readyState==4 && this.status==200) {
			console.log(this.responseText);
		  }
          if (this.responseText.length>100) {
              console.log("You are not logged in");
               document.getElementById("info").innerHTML = "<div class=welcome><font color='darkred'>Results were not submitted because you are not logged in. Open a new tab, log in to the book again and retry submission.</font></div>";
          }
	  }
	  xmlhttp.open("GET","php/checkonline.php",true);
	  xmlhttp.send();
        
		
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

			$.ajax({
				type: "GET",
				url: "php/gradepolevault.php?q1=" + q1 + "&q2=" +q2 + "&q3=" + q3 + "&q4=" + q4 + "&q5=" + q5
 + "&q6=" + q6,	
				async: false,
				success: function(data){
					answers = data.split(";;");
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
        
        document.getElementById("info").innerHTML = "<div class=welcome>Results have been submitted. Click <a href=vidlessonsummary.php>here</a> to check other quizzes.</div>";
	}
	</script>
					
	</div>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/jquery-1.11.3.min.js"></script>
    <script src="js/bootstrap.js"></script>
    <script type="text/javascript" src="js/quizforces.js"></script>
    <script>w3.includeHTML();</script>

    
	
</script>

<script>
 $.ajax({
		type: "GET",
		url: "php/getcourse.php",
		success: function(data){
			document.getElementById('txtCourse').innerHTML = data;
			return;
		}
	});
</script>
<script>
            var accounttype = "";
            $.ajax({
                type: "GET",
                url: "php/getaccounttype.php",
                success: function(data){
                    accounttype = data;
                    if (accounttype=="Teacher") {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarteacher.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    else if (accounttype=="TA")
					{
						document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarta.html?v=1.1'></div>";
                        w3.includeHTML();
					}
					else
                    {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarcss.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    return;
                }
            });
            
            </script>
</body>

</html>