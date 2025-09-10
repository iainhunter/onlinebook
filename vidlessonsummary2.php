<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Video Lesson</title>
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
	<script type="text/javascript" src="https://rawgit.com/allensarkisyan/VideoFrame/master/VideoFrame.min.js"></script>
	<link href="css/videoquiz.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    
    <script src="https://www.w3schools.com/lib/w3.js"></script>
	
	<style>
		.complete {color: darkgreen;
		font-weight: bold;
		}
		.incomplete {color: darkred;
		font-weight: bold;
		}
	</style>
	
</head>

<body>

	
	
		 <h1>Video Quiz Results</h1>
	<p><b>Quiz 1: Long Jump</b> <div id="quiz01"></div></p>
	<p><b>Quiz 2: Sprinting</b> <div id="quiz02"></div></p>
	<p><b>Quiz 3: Shot Put</b> <div id="quiz03"></div></p>
	<p><b>Quiz 4: Race Start</b> <div id="quiz04"></div></p>
	<p><b>Quiz 5: Pole Vault</b> <div id="quiz05"></div></p>
	<p><b>Quiz 6: High Jump</b> <div id="quiz06"></div></p>
	<p><b>Quiz 7: Running</b> <div id="quiz07"></div></p>
	<p><b>Quiz 8: Gymnast Spin</b> <div id="quiz08"></div></p>
	
	    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/bootstrap.js"></script>
    <script>w3.includeHTML();</script>
		

<script>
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
			receiveddata = this.responseText.split(":::");
			console.log(receiveddata);
			//Long Jump
			if (receiveddata[0].length>3) {
				completedData = receiveddata[0].split(";;");
				document.getElementById('quiz01').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz01').innerHTML = "You have not completed this quiz yet.";
			}
			//Sprinting
			if (receiveddata[1].length>3) {
				completedData = receiveddata[1].split(";;");
				document.getElementById('quiz02').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz02').innerHTML = "You have not completed this quiz yet.";
			}
			//Shot Put
			if (receiveddata[2].length>3) {
				completedData = receiveddata[2].split(";;");
				document.getElementById('quiz03').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz03').innerHTML = "You have not completed this quiz yet.";
			}
			//Race Start
			if (receiveddata[3].length>3) {
				completedData = receiveddata[3].split(";;");
				document.getElementById('quiz04').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz04').innerHTML = "You have not completed this quiz yet.";
			}
			//Pole Vault
			if (receiveddata[4].length>3) {
				completedData = receiveddata[4].split(";;");
				document.getElementById('quiz05').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz05').innerHTML = "You have not completed this quiz yet.";
			}
			//High Jump
			if (receiveddata[5].length>3) {
				completedData = receiveddata[5].split(";;");
				document.getElementById('quiz06').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz06').innerHTML = "You have not completed this quiz yet.";
			}
			//Running
			if (receiveddata[6].length>3) {
				completedData = receiveddata[6].split(";;");
				document.getElementById('quiz07').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz07').innerHTML = "You have not completed this quiz yet.";
			}
			//Gymnast spin
			if (receiveddata[7].length>3) {
				completedData = receiveddata[7].split(";;");
				document.getElementById('quiz08').innerHTML = "<font color='green'><b>You completed this quiz on " + completedData[completedData.length - 1] + ".</b></font>";
			}
			else
			{
				document.getElementById('quiz08').innerHTML = "You have not completed this quiz yet.";
			}
		  }
	  }
	  xmlhttp.open("GET","php/checksummary.php",true);
	  xmlhttp.send();	
</script>

</body>
                                                

</html>
