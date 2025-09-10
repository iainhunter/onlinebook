<?php

    // First we execute our common code to connection to the database and start the session 
    require("login/common.php"); 
    

    // At the top of the page we check to see whether the user is logged in or not 
    if(empty($_SESSION['user'])) 
    { 
        // If they are not, we redirect them to the login page. 
        header("Location: login.php"); 
         
        // Remember that this die statement is absolutely critical.  Without it, 
        // people can view your members-only content without logging in. 
        die("Redirecting to login.php"); 
    } 
     
    // Everything below this point in the file is secured by the login system 
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Survey</title>

    <link href="css/glossary.css" rel="stylesheet" type="text/css" />
    <link href="css/dictionary.css" rel="stylesheet" type="text/css" />
    <link href="css/practiceProblems.css" rel="stylesheet" type="text/css" />
    <link href="css/style.css" rel="stylesheet" type="text/css" />
    <link href="css/booklayout.css" rel="stylesheet" type="text/css" />
    <link href="css/equationrollover.css" rel="StyleSheet" type="text/css" media="screen" />
    <link href="css/quizzes.css" type="text/css" rel="stylesheet" />
    <link href="css/alert.css" type="text/css" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    <link href="css/bootstrap.css" rel="stylesheet">
    <script type="text/javascript" src="dictionary/jquery-1.5.1.min.js" language="javascript"></script>
    <script type="text/javascript" src="dictionary/dictionary.js" language="javascript"></script>
	<script src="js/w3.js"></script>
	<script type="text/javascript" src="js/sorttable.js" language="javascript"></script>
	
	<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'UA-109277761-1');
</script>
</head>

<body>
    <div class="container-fluid">
        <div class="row" style="background-color: #194759;">
            <div class="text-left col-sm-12">
                <img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><img src="images/header.png" width="732" height="auto" style="max-width: 100%" alt="" />
                <p>
                    <font size="+3" color="#DFF2F2">Survey of Interests</font>
                </p>
            </div>
        </div>
    </div>

<div w3-include-html="navbar.html"></div>
   
    <div class="container-fluid">

        <div class="row">
            <div class="text-left col-sm-9">
            
            <h3>Future Plan Survey Results</h3>
            
                       
<p id="numVote"></p>

<p>3 points were given for a first place vote, 2 for second, and 1 for third<br>
	Sort columns by clicking on column heading</p>

<table border="1" id="futureplans" class="sortable" cellpadding="3">
	<tr  bgcolor="#D4D4D4">
		<th>Future Plans</th>
		<th align="center">Points</th>
	</tr>
	<tr>
		<td>Chiropractic School</td>
		<td align="center" id="chiro"></td>
	</tr>
	<tr>
		<td>Dental School</td>
		<td align="center" id="dental"></td>
	</tr>
	<tr>
		<td>Master's Degree</td>
		<td align="center" id="masters"></td>
	</tr>
	<tr>
		<td>Medical School</td>
		<td align="center" id="medical"></td>
	</tr>
	<tr>
		<td>No Further Schooling</td>
		<td align="center" id="nofurther"></td>
	</tr>
	<tr>
		<td>Optometry School</td>
		<td align="center" id="optometry"></td>
	</tr>
	<tr>
		<td>Other</td>
		<td align="center" id="other"></td>
	</tr>
	<tr>
		<td>Osteopathic Medicine</td>
		<td align="center" id="osteo"></td>
	</tr>
	<tr>
		<td>PA School</td>
		<td align="center" id="pa"></td>
	</tr>
	<tr>
		<td>Podiatry School</td>
		<td align="center" id="podiatry"></td>
	</tr>
	<tr>
		<td>PT School</td>
		<td align="center" id="pt"></td>
	</tr>
</table>

				<p>&nbsp;</p>
				
<table border="1" id="futureplans" class="sortable" cellpadding="3">
	<tr bgcolor="#D4D4D4">
		<th><b>Future Plans</b></td>
		<th align="center">First place votes (% of total)</td>
		<th align="center">Second place votes (% of total)</td>
		<th align="center">Third place votes (% of total)</td>
	<tr>
		<td>Chiropractic School</td><td align="center" id="firstChi"></td><td align="center" id="secondChi"></td><td align="center" id="thirdChi"></td>
	</tr>
	<tr>
		<td>Dental School</td><td align="center" id="firstDen"></td><td align="center" id="secondDen"></td><td align="center" id="thirdDen"></td>
	</tr>
	<tr>
		<td>Master's Degree</td><td align="center" id="firstMas"></td><td align="center" id="secondMas"></td><td align="center" id="thirdMas"></td>
	</tr>
	<tr>
		<td>Medical School</td><td align="center" id="firstMed"></td><td align="center" id="secondMed"></td><td align="center" id="thirdMed"></td>
	</tr>
	<tr>
		<td>No Further Schooling</td><td align="center" id="firstNo"></td><td align="center" id="secondNo"></td><td align="center" id="thirdNo"></td>
	</tr>
	<tr>
		<td>Optometry School</td><td align="center" id="firstOpt"></td><td align="center" id="secondOpt"></td><td align="center" id="thirdOpt"></td>
	</tr>
	<tr>
		<td>Other</td><td align="center" id="firstOth"></td><td align="center" id="secondOth"></td><td align="center" id="thirdOth"></td>
	</tr>
	<tr>
		<td>Osteopathic Medicine</td><td align="center" id="firstOst"></td><td align="center" id="secondOst"></td><td align="center" id="thirdOst"></td>
	</tr>
	<tr>
		<td>PA School</td><td align="center" id="firstPA"></td><td align="center" id="secondPA"></td><td align="center" id="thirdPA"></td>
	</tr>
	<tr>
		<td>Podiatry School</td><td align="center" id="firstPod"></td><td align="center" id="secondPod"></td><td align="center" id="thirdPod"></td>
	</tr>
	<tr>
		<td>PT School</td><td align="center" id="firstPT"></td><td align="center" id="secondPT"></td><td align="center" id="thirdPT"></td>
	</tr>
	
</table>



			   <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               
               
    <table border="1" id="futureplans" class="sortable" cellpadding="3">
	<tr  bgcolor="#D4D4D4">
		<th>Favorite Activities</th>
		<th align="center">Points</th>
	</tr>
	<tr>
		<td>Baseball</td>
		<td align="center" id="baseball"></td>
	</tr>
	<tr>
		<td>Basketball</td>
		<td align="center" id="basketball"></td>
	</tr>
	<tr>
		<td>Cycling</td>
		<td align="center" id="cycling"></td>
	</tr>
	<tr>
		<td>Dance</td>
		<td align="center" id="dance"></td>
	</tr>
	<tr>
		<td>Football</td>
		<td align="center" id="football"></td>
	</tr>
	<tr>
		<td>Golf</td>
		<td align="center" id="golf"></td>
	</tr>
	<tr>
		<td>Ice Hockey</td>
		<td align="center" id="hockey"></td>
	</tr>
	<tr>
		<td>Rock Climbing</td>
		<td align="center" id="climbing"></td>
	</tr>
	<tr>
		<td>Rugby</td>
		<td align="center" id="rugby"></td>
	</tr>
	<tr>
		<td>Soccer</td>
		<td align="center" id="soccer"></td>
	</tr>
	<tr>
		<td>Softball</td>
		<td align="center" id="softball"></td>
	</tr>
	<tr>
		<td>Swimming-Diving</td>
		<td align="center" id="swimming"></td>
	</tr>
	<tr>
		<td>Tennis</td>
		<td align="center" id="tennis"></td>
	</tr>
	<tr>
		<td>Track and Field</td>
		<td align="center" id="track"></td>
	</tr>
	<tr>
		<td>Triathlon</td>
		<td align="center" id="triathlon"></td>
	</tr>
	<tr>
		<td>Volleyball</td>
		<td align="center" id="volleyball"></td>
	</tr>
</table>

				<p>&nbsp;</p>
				
<table border="1" id="favactivities" class="sortable" cellpadding="3">
	<tr bgcolor="#D4D4D4">
		<th><b>Activities</b></td>
		<th align="center">First place votes (% of total)</td>
		<th align="center">Second place votes (% of total)</td>
		<th align="center">Third place votes (% of total)</td>
	<tr>
		<td>Baseball</td><td align="center" id="firstBase"></td><td align="center" id="secondBase"></td><td align="center" id="thirdBase"></td>
	</tr>
	<tr>
		<td>Basketball</td><td align="center" id="firstBask"></td><td align="center" id="secondBask"></td><td align="center" id="thirdBask"></td>
	</tr>
	<tr>
		<td>Cycling</td><td align="center" id="firstCycl"></td><td align="center" id="secondCycl"></td><td align="center" id="thirdCycl"></td>
	</tr>
	<tr>
		<td>Dance</td><td align="center" id="firstDanc"></td><td align="center" id="secondDanc"></td><td align="center" id="thirdDanc"></td>
	</tr>
	<tr>
		<td>Football</td><td align="center" id="firstFoot"></td><td align="center" id="secondFoot"></td><td align="center" id="thirdFoot"></td>
	</tr>
	<tr>
		<td>Golf</td><td align="center" id="firstGolf"></td><td align="center" id="secondGolf"></td><td align="center" id="thirdGolf"></td>
	</tr>
	<tr>
		<td>Ice Hockey</td><td align="center" id="firstHock"></td><td align="center" id="secondHock"></td><td align="center" id="thirdHock"></td>
	</tr>
	<tr>
		<td>Rock Climbing</td><td align="center" id="firstRock"></td><td align="center" id="secondRock"></td><td align="center" id="thirdRock"></td>
	</tr>
	<tr>
		<td>Rugby</td><td align="center" id="firstRugb"></td><td align="center" id="secondRugb"></td><td align="center" id="thirdRugb"></td>
	</tr>
	<tr>
		<td>Soccer</td><td align="center" id="firstSocc"></td><td align="center" id="secondSocc"></td><td align="center" id="thirdSocc"></td>
	</tr>
	<tr>
		<td>Softball</td><td align="center" id="firstSoft"></td><td align="center" id="secondSoft"></td><td align="center" id="thirdSoft"></td>
	</tr>
	<tr>
		<td>Swimming-Diving</td><td align="center" id="firstSwim"></td><td align="center" id="secondSwim"></td><td align="center" id="thirdSwim"></td>
	</tr>
	<tr>
		<td>Tennis</td><td align="center" id="firstTenn"></td><td align="center" id="secondTenn"></td><td align="center" id="thirdTenn"></td>
	</tr>
	<tr>
		<td>Track and Field</td><td align="center" id="firstTrac"></td><td align="center" id="secondTrac"></td><td align="center" id="thirdTrac"></td>
	</tr>
	<tr>
		<td>Triathlon</td><td align="center" id="firstTria"></td><td align="center" id="secondTria"></td><td align="center" id="thirdTria"></td>
	</tr>
	<tr>
		<td>Volleyball</td><td align="center" id="firstVoll"></td><td align="center" id="secondVoll"></td><td align="center" id="thirdVoll"></td>
	</tr>
	
</table>

              
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
<div class="row">
                <div class="text-center col-md-6 col-md-offset-3">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
            </div>
            <hr>
        </div>
    </div>

<!--  Results of Interests -->
<script type="text/javascript">
//Get SurveyArray from database
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
			$solvedArray = this.responseText.split(",");
			console.log($solvedArray);
		}
    };
    xhttp.open("GET", "php/surveyarray.php", false);
    xhttp.send(); 
	
	//add three points for a first place vote
	var count = 0;
	var medicalschool = 0;
	var physicaltherapy = 0;
	var physicianassistant = 0;
	var optometryschool = 0;
	var mastersdegree = 0;
	var dentalschool = 0;
	var chiropracticschool = 0;
	var osteopathicmedicine = 0;
	var podiatryschool = 0;
	var nofurtherschooling = 0;
	var other = 0;
	
	var medVotes1 = 0;
	var ptVotes1 = 0;
	var paVotes1 = 0;
	var optVotes1 = 0;
	var mastersVotes1 = 0;
	var dentVotes1 = 0;
	var chiroVotes1 = 0;
	var osteoVotes1 = 0;
	var podVotes1 = 0;
	var noVotes1 = 0;
	var otherVotes1 = 0;
	
	var medVotes2 = 0;
	var ptVotes2 = 0;
	var paVotes2 = 0;
	var optVotes2 = 0;
	var mastersVotes2 = 0;
	var dentVotes2 = 0;
	var chiroVotes2 = 0;
	var osteoVotes2 = 0;
	var podVotes2 = 0;
	var noVotes2 = 0;
	var otherVotes2 = 0;
	
	var medVotes3 = 0;
	var ptVotes3 = 0;
	var paVotes3 = 0;
	var optVotes3 = 0;
	var mastersVotes3 = 0;
	var dentVotes3 = 0;
	var chiroVotes3 = 0;
	var osteoVotes3 = 0;
	var podVotes3 = 0;
	var noVotes3 = 0;
	var otherVotes3 = 0;
	
	count=0;
	var numData = ($solvedArray.length-1)/3;
	while (count <= numData) {
		if ($solvedArray[count] == "4") { medicalschool = medicalschool + 3; medVotes1 = medVotes1 + 1; }
		if ($solvedArray[count] == "9") { physicaltherapy = physicaltherapy + 3; ptVotes1 = ptVotes1 + 1; }
		if ($solvedArray[count] == "10") { physicianassistant = physicianassistant + 3; paVotes1 = paVotes1 + 1; }
		if ($solvedArray[count] == "6") { optometryschool = optometryschool + 3; optVotes1 = optVotes1 + 1; }
		if ($solvedArray[count] == "3") { mastersdegree = mastersdegree + 3; mastersVotes1 = mastersVotes1 + 1; }
		if ($solvedArray[count] == "2") { dentalschool = dentalschool + 3; dentVotes1 = dentVotes1 + 1; }
		if ($solvedArray[count] == "1") { chiropracticschool = chiropracticschool + 3; chiroVotes1 = chiroVotes1 + 1; }
		if ($solvedArray[count] == "7") { osteopathicmedicine = osteopathicmedicine + 3; osteoVotes1 = osteoVotes1 + 1; }
		if ($solvedArray[count] == "11") { podiatryschool = podiatryschool + 3; podVotes1 = podVotes1 + 1; }
		if ($solvedArray[count] == "5") { nofurtherschooling = nofurtherschooling + 3; noVotes1 = noVotes1 + 1; }
		if ($solvedArray[count] == "8") { other = other + 3; otherVotes1 = otherVotes1 + 1; }
		count+=1;
	}
	
	//add two points for a second place vote
	while (count <= numData*2) {
		if ($solvedArray[count] == "4") {	medicalschool = medicalschool + 2; medVotes2 = medVotes2 + 1; }
		if ($solvedArray[count] == "9") {	physicaltherapy = physicaltherapy + 2; ptVotes2 = ptVotes2 + 1; }
		if ($solvedArray[count] == "10") {	physicianassistant = physicianassistant + 2; paVotes2 = paVotes2 + 1; }
		if ($solvedArray[count] == "6") {	optometryschool = optometryschool + 2; optVotes2 = optVotes2 + 1; }
		if ($solvedArray[count] == "3") {	mastersdegree = mastersdegree + 2; mastersVotes2 = mastersVotes2 + 1; }
		if ($solvedArray[count] == "2") {	dentalschool = dentalschool + 2; dentVotes2 = dentVotes2 + 1; }
		if ($solvedArray[count] == "1") {	chiropracticschool = chiropracticschool + 2; chiroVotes2 = chiroVotes2 + 1; }
		if ($solvedArray[count] == "7") {	osteopathicmedicine = osteopathicmedicine + 2; osteoVotes2 = osteoVotes2 + 1; }
		if ($solvedArray[count] == "11") {	podiatryschool = podiatryschool + 2; podVotes2 = podVotes2 + 1; }
		if ($solvedArray[count] == "5") { nofurtherschooling = nofurtherschooling + 2; noVotes2 = noVotes2 + 1; }
		if ($solvedArray[count] == "8") {	other = other + 2; otherVotes2 = otherVotes2 + 1; }
		count+=1;
	}
	
	//add one point for a third place vote
	while (count <= numData*3) {
		if ($solvedArray[count] == "4") {	medicalschool = medicalschool + 1; medVotes3 = medVotes3 + 1; }
		if ($solvedArray[count] == "9") {	physicaltherapy = physicaltherapy + 1; ptVotes3 = ptVotes3 + 1; }
		if ($solvedArray[count] == "10") {	physicianassistant = physicianassistant + 1; paVotes3 = paVotes3 + 1; }
		if ($solvedArray[count] == "6") {	optometryschool = optometryschool + 1; optVotes3 = optVotes3 + 1; }
		if ($solvedArray[count] == "3") {	mastersdegree = mastersdegree + 1; mastersVotes3 = mastersVotes3 + 1; }
		if ($solvedArray[count] == "2") {	dentalschool = dentalschool + 1; dentVotes3 = dentVotes3 + 1; }
		if ($solvedArray[count] == "1") {	chiropracticschool = chiropracticschool + 1; chiroVotes3 = chiroVotes3 + 1; }
		if ($solvedArray[count] == "7") {	osteopathicmedicine = osteopathicmedicine + 1; osteoVotes3 = osteoVotes3 + 1; }
		if ($solvedArray[count] == "11") {	podiatryschool = podiatryschool + 1; podVotes3 = podVotes3 + 1; }
		if ($solvedArray[count] == "5") {	nofurtherschooling = nofurtherschooling + 1; noVotes3 = noVotes3 + 1; }
		if ($solvedArray[count] == "8") {	other = other + 1; otherVotes3 = otherVotes3 + 1; }
		count+=1;
	}
	
	var numVoters1 = numData;

	//Send data to text boxes

	document.getElementById("medical").innerHTML = medicalschool
	document.getElementById("pt").innerHTML = physicaltherapy
	document.getElementById("pa").innerHTML = physicianassistant
	document.getElementById("optometry").innerHTML = optometryschool
	document.getElementById("masters").innerHTML = mastersdegree
	document.getElementById("dental").innerHTML = dentalschool
	document.getElementById("chiro").innerHTML = chiropracticschool
	document.getElementById("osteo").innerHTML = osteopathicmedicine
	document.getElementById("podiatry").innerHTML = podiatryschool
	document.getElementById("nofurther").innerHTML = nofurtherschooling
	document.getElementById("other").innerHTML = other

	document.getElementById("firstMed").innerHTML = Math.round(10*((medVotes1/numVoters1)*10))/10
	document.getElementById("firstPT").innerHTML = Math.round(10*((ptVotes1/numVoters1)*10))/10
	document.getElementById("firstPA").innerHTML = Math.round(10*((paVotes1/numVoters1)*10))/10
	document.getElementById("firstOpt").innerHTML = Math.round(10*((optVotes1/numVoters1)*10))/10
	document.getElementById("firstMas").innerHTML = Math.round(10*((mastersVotes1/numVoters1)*10))/10
	document.getElementById("firstDen").innerHTML = Math.round(10*((dentVotes1/numVoters1)*10))/10
	document.getElementById("firstChi").innerHTML = Math.round(10*((chiroVotes1/numVoters1)*10))/10
	document.getElementById("firstOst").innerHTML = Math.round(10*((osteoVotes1/numVoters1)*10))/10
	document.getElementById("firstPod").innerHTML = Math.round(10*((podVotes1/numVoters1)*10))/10
	document.getElementById("firstNo").innerHTML = Math.round(10*((noVotes1/numVoters1)*10))/10
	document.getElementById("firstOth").innerHTML = Math.round(10*((otherVotes1/numVoters1)*10))/10
	
	document.getElementById("secondMed").innerHTML = Math.round(10*((medVotes2/numVoters1)*10))/10
	document.getElementById("secondPT").innerHTML = Math.round(10*((ptVotes2/numVoters1)*10))/10
	document.getElementById("secondPA").innerHTML = Math.round(10*((paVotes2/numVoters1)*10))/10
	document.getElementById("secondOpt").innerHTML = Math.round(10*((optVotes2/numVoters1)*10))/10
	document.getElementById("secondMas").innerHTML = Math.round(10*((mastersVotes2/numVoters1)*10))/10
	document.getElementById("secondDen").innerHTML = Math.round(10*((dentVotes2/numVoters1)*10))/10
	document.getElementById("secondChi").innerHTML = Math.round(10*((chiroVotes2/numVoters1)*10))/10
	document.getElementById("secondOst").innerHTML = Math.round(10*((osteoVotes2/numVoters1)*10))/10
	document.getElementById("secondPod").innerHTML = Math.round(10*((podVotes2/numVoters1)*10))/10
	document.getElementById("secondNo").innerHTML = Math.round(10*((noVotes2/numVoters1)*10))/10
	document.getElementById("secondOth").innerHTML = Math.round(10*((otherVotes2/numVoters1)*10))/10
	
	document.getElementById("thirdMed").innerHTML = Math.round(10*((medVotes3/numVoters1)*10))/10
	document.getElementById("thirdPT").innerHTML = Math.round(10*((ptVotes3/numVoters1)*10))/10
	document.getElementById("thirdPA").innerHTML = Math.round(10*((paVotes3/numVoters1)*10))/10
	document.getElementById("thirdOpt").innerHTML = Math.round(10*((optVotes3/numVoters1)*10))/10
	document.getElementById("thirdMas").innerHTML = Math.round(10*((mastersVotes3/numVoters1)*10))/10
	document.getElementById("thirdDen").innerHTML = Math.round(10*((dentVotes3/numVoters1)*10))/10
	document.getElementById("thirdChi").innerHTML = Math.round(10*((chiroVotes3/numVoters1)*10))/10
	document.getElementById("thirdOst").innerHTML = Math.round(10*((osteoVotes3/numVoters1)*10))/10
	document.getElementById("thirdPod").innerHTML = Math.round(10*((podVotes3/numVoters1)*10))/10
	document.getElementById("thirdNo").innerHTML = Math.round(10*((noVotes3/numVoters1)*10))/10
	document.getElementById("thirdOth").innerHTML = Math.round(10*((otherVotes3/numVoters1)*10))/10

</script>



<!--  Results of Activities -->
<script type="text/javascript">
//Get SurveyArray from database
    var $solvedArray2 = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray2 = this.responseText.split(",");
			console.log($solvedArray2);
		}
    };
     xhttp.open("GET", "php/surveyarray2.php", false);
    xhttp.send(); 
	
	//add three points for a first place vote
	var baseball = 0;
	var basketball = 0;
	var cycling = 0;
	var dance = 0;
	var football = 0;
	var golf = 0;
	var hockey = 0;
	var climbing = 0;
	var rugby = 0;
	var soccer = 0;
	var softball = 0;
	var swimming = 0;
	var tennis = 0;
	var track = 0;
	var triathlon = 0;
	var volleyball = 0;

	var baseVotes1 = 0;
	var baskVotes1 = 0;
	var cyclVotes1 = 0;
	var dancVotes1 = 0;
	var footVotes1 = 0;
	var golfVotes1 = 0;
	var hockVotes1 = 0;
	var rockVotes1 = 0;
	var rugbVotes1 = 0;
	var soccVotes1 = 0;
	var softVotes1 = 0;
	var swimVotes1 = 0;
	var tennVotes1 = 0;
	var tracVotes1 = 0;
	var triaVotes1 = 0;
	var vollVotes1 = 0;
	
	var baseVotes2 = 0;
	var baskVotes2 = 0;
	var cyclVotes2 = 0;
	var dancVotes2 = 0;
	var footVotes2 = 0;
	var golfVotes2 = 0;
	var hockVotes2 = 0;
	var rockVotes2 = 0;
	var rugbVotes2 = 0;
	var soccVotes2 = 0;
	var softVotes2 = 0;
	var swimVotes2 = 0;
	var tennVotes2 = 0;
	var tracVotes2 = 0;
	var triaVotes2 = 0;
	var vollVotes2 = 0;
	
	var baseVotes3 = 0;
	var baskVotes3 = 0;
	var cyclVotes3 = 0;
	var dancVotes3 = 0;
	var footVotes3 = 0;
	var golfVotes3 = 0;
	var hockVotes3 = 0;
	var rockVotes3 = 0;
	var rugbVotes3 = 0;
	var soccVotes3 = 0;
	var softVotes3 = 0;
	var swimVotes3 = 0;
	var tennVotes3 = 0;
	var tracVotes3 = 0;
	var triaVotes3 = 0;
	var vollVotes3 = 0;
	
	count = 0;
	var numData = ($solvedArray2.length-1)/3;
	while (count <= numData) {
		if ($solvedArray2[count] == "1") { baseball = baseball + 3; baseVotes1 = baseVotes1 + 1; }
		if ($solvedArray2[count] == "2") {basketball = basketball + 3; baskVotes1 = baskVotes1 + 1; }
		if ($solvedArray2[count] == "3") { cycling = cycling + 3; cyclVotes1 = cyclVotes1 + 1; }
		if ($solvedArray2[count] == "4") { dance = dance + 3; dancVotes1 = dancVotes1 + 1; }
		if ($solvedArray2[count] == "5") { football = football + 3; footVotes1 = footVotes1 + 1; }
		if ($solvedArray2[count] == "6") { golf = golf + 3; golfVotes1 = golfVotes1 + 1; }
		if ($solvedArray2[count] == "7") { hockey = hockey + 3; hockVotes1 = hockVotes1 + 1; }
		if ($solvedArray2[count] == "8") { climbing = climbing + 3; rockVotes1 = rockVotes1 + 1; }
		if ($solvedArray2[count] == "9") { rugby = rugby + 3; rugbVotes1 = rugbVotes1 + 1; }
		if ($solvedArray2[count] == "10") { soccer = soccer + 3; soccVotes1 = soccVotes1 + 1; }
		if ($solvedArray2[count] == "11") { softball = softball + 3; softVotes1 = softVotes1 + 1; }
		if ($solvedArray2[count] == "12") { swimming = swimming + 3; swimVotes1 = swimVotes1 + 1; }
		if ($solvedArray2[count] == "13") { tennis = tennis + 3; tennVotes1 = tennVotes1 + 1; }
		if ($solvedArray2[count] == "14") { track = track + 3; tracVotes1 = tracVotes1 + 1; }
		if ($solvedArray2[count] == "15") { triathlon = triathlon + 3; triaVotes1 = triaVotes1 + 1; }
		if ($solvedArray2[count] == "16") { volleyball = volleyball + 3; vollVotes1 = vollVotes1 + 1; }
		count+=1;
	}
	
	//add two points for a second place vote
	while (count <= numData*2) {
		if ($solvedArray2[count] == "1") { baseball = baseball + 2; baseVotes2 = baseVotes2 + 1; }
		if ($solvedArray2[count] == "2") {basketball = basketball + 2; baskVotes2 = baskVotes2 + 1; }
		if ($solvedArray2[count] == "3") {	cycling = cycling + 2; cyclVotes2 = cyclVotes2 + 1; }
		if ($solvedArray2[count] == "4") { dance = dance + 2; dancVotes2 = dancVotes2 + 1; }
		if ($solvedArray2[count] == "5") { football = football + 2; footVotes2 = footVotes2 + 1; }
		if ($solvedArray2[count] == "6") { golf = golf + 2; golfVotes2 = golfVotes2 + 1; }
		if ($solvedArray2[count] == "7") { hockey = hockey + 2; hockVotes2 = hockVotes2 + 1; }
		if ($solvedArray2[count] == "8") { climbing = climbing + 2; rockVotes2 = rockVotes2 + 1; }
		if ($solvedArray2[count] == "9") { rugby = rugby + 2; rugbVotes2 = rugbVotes2 + 1; }
		if ($solvedArray2[count] == "10") { soccer = soccer + 2; soccVotes2 = soccVotes2 + 1; }
		if ($solvedArray2[count] == "11") { softball = softball + 2; softVotes2= softVotes2 + 1; }
		if ($solvedArray2[count] == "12") { swimming = swimming + 2; swimVotes2 = swimVotes2 + 1; }
		if ($solvedArray2[count] == "13") { tennis = tennis + 2; tennVotes1 = tennVotes2 + 1; }
		if ($solvedArray2[count] == "14") { track = track + 2; tracVotes2 = tracVotes2 + 1; }
		if ($solvedArray2[count] == "15") { triathlon = triathlon + 2; triaVotes2 = triaVotes2 + 1; }
		if ($solvedArray2[count] == "16") { volleyball = volleyball + 2; vollVotes2 = vollVotes2 + 1; }
		count+=1;
	}
	
	//add one points for a third place vote
	while (count <= numData*3) {
		if ($solvedArray2[count] == "1") { baseball = baseball + 1; baseVotes3 = baseVotes3 + 1; }
		if ($solvedArray2[count] == "2") {basketball = basketball + 1; baskVotes3 = baskVotes3 + 1; }
		if ($solvedArray2[count] == "3") {	cycling = cycling + 1; cyclVotes3 = cyclVotes3 + 1; }
		if ($solvedArray2[count] == "4") { dance = dance + 1; dancVotes3 = dancVotes3 + 1; }
		if ($solvedArray2[count] == "5") { football = football + 1; footVotes3 = footVotes3 + 1; }
		if ($solvedArray2[count] == "6") { golf = golf + 1; golfVotes3 = golfVotes3 + 1; }
		if ($solvedArray2[count] == "7") { hockey = hockey + 1; hockVotes3 = hockVotes3 + 1; }
		if ($solvedArray2[count] == "8") { climbing = climbing + 1; rockVotes3 = rockVotes3 + 1; }
		if ($solvedArray2[count] == "9") { rugby = rugby + 1; rugbVotes3 = rugbVotes3 + 1; }
		if ($solvedArray2[count] == "10") { soccer = soccer + 1; soccVotes3 = soccVotes3 + 1; }
		if ($solvedArray2[count] == "11") { softball = softball + 1; softVotes3 = softVotes3 + 1; }
		if ($solvedArray2[count] == "12") { swimming = swimming + 1; swimVotes3 = swimVotes3 + 1; }
		if ($solvedArray2[count] == "13") { tennis = tennis + 1; tennVotes3 = tennVotes3 + 1; }
		if ($solvedArray2[count] == "14") { track = track + 1; tracVotes3 = tracVotes3 + 1; }
		if ($solvedArray2[count] == "15") { triathlon = triathlon + 1; triaVotes3 = triaVotes3 + 1; }
		if ($solvedArray2[count] == "16") { volleyball = volleyball + 1; vollVotes3 = vollVotes3 + 1; }
		console.log(count);
		count+=1;
	}

	var numVoters2 = numData;

	//Send data to text boxes
	document.getElementById("numVote").innerHTML = "Number of Occupation Voters: " + numVoters1 + "<br>Number of Activities Voters: " + numVoters2

	document.getElementById("baseball").innerHTML = baseball
	document.getElementById("basketball").innerHTML = basketball
	document.getElementById("cycling").innerHTML = cycling
	document.getElementById("dance").innerHTML = dance
	document.getElementById("football").innerHTML = football
	document.getElementById("golf").innerHTML = golf
	document.getElementById("hockey").innerHTML = hockey
	document.getElementById("climbing").innerHTML = climbing
	document.getElementById("rugby").innerHTML = rugby
	document.getElementById("soccer").innerHTML = soccer
	document.getElementById("softball").innerHTML = softball
	document.getElementById("swimming").innerHTML = swimming
	document.getElementById("tennis").innerHTML = tennis
	document.getElementById("track").innerHTML = track
	document.getElementById("triathlon").innerHTML = triathlon
	document.getElementById("volleyball").innerHTML = volleyball

	document.getElementById("firstBase").innerHTML = Math.round(10*(baseVotes1/numVoters2)*10)/10
	document.getElementById("firstBask").innerHTML = Math.round(10*(baskVotes1/numVoters2)*10)/10
	document.getElementById("firstCycl").innerHTML = Math.round(10*(cyclVotes1/numVoters2)*10)/10
	document.getElementById("firstDanc").innerHTML = Math.round(10*(dancVotes1/numVoters2)*10)/10
	document.getElementById("firstFoot").innerHTML = Math.round(10*(footVotes1/numVoters2)*10)/10
	document.getElementById("firstGolf").innerHTML = Math.round(10*(golfVotes1/numVoters2)*10)/10
	document.getElementById("firstHock").innerHTML = Math.round(10*(hockVotes1/numVoters2)*10)/10
	document.getElementById("firstRock").innerHTML = Math.round(10*(rockVotes1/numVoters2)*10)/10
	document.getElementById("firstRugb").innerHTML = Math.round(10*(rugbVotes1/numVoters2)*10)/10
	document.getElementById("firstSocc").innerHTML = Math.round(10*(soccVotes1/numVoters2)*10)/10
	document.getElementById("firstSoft").innerHTML = Math.round(10*(softVotes1/numVoters2)*10)/10
	document.getElementById("firstSwim").innerHTML = Math.round(10*(swimVotes1/numVoters2)*10)/10
	document.getElementById("firstTenn").innerHTML = Math.round(10*(tennVotes1/numVoters2)*10)/10
	document.getElementById("firstTrac").innerHTML = Math.round(10*(tracVotes1/numVoters2)*10)/10
	document.getElementById("firstTria").innerHTML = Math.round(10*(triaVotes1/numVoters2)*10)/10
	document.getElementById("firstVoll").innerHTML = Math.round(10*(vollVotes1/numVoters2)*10)/10
	
	document.getElementById("secondBase").innerHTML = Math.round(10*(baseVotes2/numVoters2)*10)/10
	document.getElementById("secondBask").innerHTML = Math.round(10*(baskVotes2/numVoters2)*10)/10
	document.getElementById("secondCycl").innerHTML = Math.round(10*(cyclVotes2/numVoters2)*10)/10
	document.getElementById("secondDanc").innerHTML = Math.round(10*(dancVotes2/numVoters2)*10)/10
	document.getElementById("secondFoot").innerHTML = Math.round(10*(footVotes2/numVoters2)*10)/10
	document.getElementById("secondGolf").innerHTML = Math.round(10*(dentVotes2/numVoters2)*10)/10
	document.getElementById("secondHock").innerHTML = Math.round(10*(hockVotes2/numVoters2)*10)/10
	document.getElementById("secondRock").innerHTML = Math.round(10*(rockVotes2/numVoters2)*10)/10
	document.getElementById("secondRugb").innerHTML = Math.round(10*(rugbVotes2/numVoters2)*10)/10
	document.getElementById("secondSocc").innerHTML = Math.round(10*(soccVotes2/numVoters2)*10)/10
	document.getElementById("secondSoft").innerHTML = Math.round(10*(softVotes2/numVoters2)*10)/10
	document.getElementById("secondSwim").innerHTML = Math.round(10*(swimVotes2/numVoters2)*10)/10
	document.getElementById("secondTenn").innerHTML = Math.round(10*(tennVotes2/numVoters2)*10)/10
	document.getElementById("secondTrac").innerHTML = Math.round(10*(tracVotes2/numVoters2)*10)/10
	document.getElementById("secondTria").innerHTML = Math.round(10*(triaVotes2/numVoters2)*10)/10
	document.getElementById("secondVoll").innerHTML = Math.round(10*(vollVotes2/numVoters2)*10)/10
	
	document.getElementById("thirdBase").innerHTML = Math.round(10*(baseVotes3/numVoters2)*10)/10
	document.getElementById("thirdBask").innerHTML = Math.round(10*(baskVotes3/numVoters2)*10)/10
	document.getElementById("thirdCycl").innerHTML = Math.round(10*(cyclVotes3/numVoters2)*10)/10
	document.getElementById("thirdDanc").innerHTML = Math.round(10*(dancVotes3/numVoters2)*10)/10
	document.getElementById("thirdFoot").innerHTML = Math.round(10*(footVotes3/numVoters2)*10)/10
	document.getElementById("thirdGolf").innerHTML = Math.round(10*(dentVotes3/numVoters2)*10)/10
	document.getElementById("thirdHock").innerHTML = Math.round(10*(hockVotes3/numVoters2)*10)/10
	document.getElementById("thirdRock").innerHTML = Math.round(10*(rockVotes3/numVoters2)*10)/10
	document.getElementById("thirdRugb").innerHTML = Math.round(10*(rugbVotes3/numVoters2)*10)/10
	document.getElementById("thirdSocc").innerHTML = Math.round(10*(soccVotes3/numVoters2)*10)/10
	document.getElementById("thirdSoft").innerHTML = Math.round(10*(softVotes3/numVoters2)*10)/10
	document.getElementById("thirdSwim").innerHTML = Math.round(10*(swimVotes3/numVoters2)*10)/10
	document.getElementById("thirdTenn").innerHTML = Math.round(10*(tennVotes3/numVoters2)*10)/10
	document.getElementById("thirdTrac").innerHTML = Math.round(10*(tracVotes3/numVoters2)*10)/10
	document.getElementById("thirdTria").innerHTML = Math.round(10*(triaVotes3/numVoters2)*10)/10
	document.getElementById("thirdVoll").innerHTML = Math.round(10*(vollVotes3/numVoters2)*10)/10
	
</script>
</body>
</html>
