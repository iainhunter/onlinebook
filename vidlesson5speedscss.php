<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Video Lesson</title>
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
	<script type="text/javascript" src="js/VideoFrame.min.js"></script>
	<link href="css/videoquiz.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet" type="text/css" />
    
    <script src="js/w3.js"></script>
</head>
<style>
	.grid-container {
	  display: grid;
	  grid-template-columns: auto auto;
	  padding: 3px;
	  max-width: 980px;
	}
	.grid-item {
	  padding: 12px;
	  text-align: center;
	}
	</style>
<body>

	
	<!-- Fixed at top -->
	 <div style="float:left; width: 1000px">
	 <div style="height:800px;">
		 
		 <h1>Video Application: Chapter 9 - Running Speed</h1>
	<video border="1" controls height="auto" style="max-width: 800px;" id="video"> 
		<source src="movies/5speeds.mp4" type="video/mp4">
		<source src="movies/5speeds.webm" type="video/webm">
	</video>
	
	<div class="grid-container">
		<div class="grid-item"><button id="Q1">Image for Questions 1 &amp; 2</button></div>
		<div class="grid-item"><button id="submitbutton" onclick="gradeQuiz()">Submit</button></div>
		
	 </div>
	 </div>
	</div>
	 
	 <!--  Scrollable  -->
	 <div style="background-color: white; float: right; max-width: 600px; height: 800px; overflow:auto;">
		 <div id="info"></div>
         <h2>Questions:</h2>
         <ol>
            	<li>
					<h3>Compare knee flexion during swing phase between the slowest and the fastest speeds. How will the location of the center of mass of the combined thigh, shank and foot (measured by variable “r” in the moment of inertia equation) be different at the faster speed?</h3>
					<div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
                    <label for="question-1-answers-A">A) It will be further from the hip axis of rotation <span id="q1A" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
                    <label for="question-1-answers-B">B) It will be closer to the hip axis of rotation <span id="q1B" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
                    <label for="question-1-answers-C">C) It will not be changed <span id="q1C" value=""><span></label></div>
                    <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
                    <label for="question-1-answers-D">D) It will be located at the knee joint <span id="q1D" value=""><span></label></div>
               </li>
                
                <li>
                    <h3>Compare knee flexion during swing phase between the slowest and the fastest speed. How will the radius of gyration (variable “k” in the moment of inertia equation) of the combined thigh, shank and foot change at the faster speed?</h3>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
                    <label for="question-2-answers-A">A) Radius of gyration will decrease <span id="q2A" value=""><span></label></div>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
                    <label for="question-2-answers-B">B) Radius of gyration will increase <span id="q2B" value=""><span></label></div>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
                    <label for="question-2-answers-C">C) Radius of gyration will not change <span id="q2C" value=""><span></label></div>
                    <div><input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
                    <label for="question-2-answers-D">D) Need more information <span id="q2D" value=""><span></label></div>
                </li>
                
                <li>
                    <h3>Using your answer from # 1 and 2, how will the angular inertia about the hip joint be altered when switching from the slowest to fastest speed?</h3>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
                    <label for="question-3-answers-A">A) Angular inertia will not change <span id="q3A" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
                    <label for="question-3-answers-B">B) Angular inertia will be higher at the faster pace <span id="q3B" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
                    <label for="question-3-answers-C">C) Angular inertia will be lower at the faster pace <span id="q3C" value=""><span></label></div>
                    <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
                    <label for="question-3-answers-D">D) Need more information <span id="q3D" value=""><span></label></div>
                </li>
                
                <li>
					<h3>If the athlete put on a pair of heavy shoes and ran at an 8-minute pace, what would happen to the angular inertia about the hip joint? (think about how mass is distributed)</h3>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
					<label for="question-4-answers-A">A) Angular inertia will not change <span id="q4A" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
					<label for="question-4-answers-B">B) Angular of Inertia will be higher <span id="q4B" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
					<label for="question-4-answers-C">C) Angular of Inertia will be lower <span id="q4C" value=""><span></label></div>
					<div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
					<label for="question-4-answers-D">D) Need more information <span id="q4D" value=""><span></label></div>
                </li>
				
				<li>
                    <h3>The angular inertia of the leg decreases at the 4 minute pace, so less energy is required to swing the leg forward. Why do you think people don’t use that same position at slower speed?</<h3>
                    <div><textarea name="question-5-answers" id="question-5-answers-A" value=""></textarea></div>
				</li>
	 
            </ol>
	</div>
	
	

	
<script>
	
$('#Q1').click(function(){
	video.video.currentTime=18;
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
		var q5 = document.getElementById("question-5-answers-A").value;
		
		console.log(q1 + "," +q2 + "," + q3 + "," + q4 + "," + q5);
		
			$.ajax({
				type: "GET",
				url: "php/grade5speeds.php?q1=" + q1 + "&q2=" +q2 + "&q3=" + q3 + "&q4=" + q4 + "&q5=" + q5,	
				async: false,
				success: function(data){
					answers = data.split(";;");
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
		
		console.log(answers[0]);
		
		if (answers[0]=="CorrectA") { document.getElementById("q1A").appendChild(elem1); }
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
	}
	</script>
	
	
</body>
</html>
