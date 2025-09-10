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
        die("Redirecting to login.php");
    }

    //Then, check to see if user has an active account or if their account is expired

    $date1 = strtotime($_SESSION['user']['Register_Date']);
    $date2 = strtotime(date('Y-m-d'));
    $secs = $date2 - $date1;// == <seconds between the two times>

    //This allows Admin Access for any user with the Register_Date of 1111-11-11, 0000-00-00 is the default register_date,
    //  so it wouldn't make sense to use 0000-00-00 for Admin Access...

	$allowed = 0;
    if ($_SESSION['user']['Username'] === 'iainhunter')
    {
        $allowed = 1;
    }
    if ($_SESSION['user']['Username'] === 'indepstudy')
    {
        $allowed = 1;
    }

    //Check to see if user has active account or not, if not, then redirect back to access page to renew account

    if($allowed === 0) //This is the number of seconds in a year
    {
        // If they do not, we redirect them to the access page.
        header("Location: ../login/login.php");

        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to login.php");
    }

    // Everything below this point in the file is secured by the login system

    // We can display the user's username to them by reading it from the session array.  Remember that because
    // a username is user submitted content we must use htmlentities on it before displaying it to the user.

?>


<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Final Creator</title>
	
	<script src="final.js"></script>
	<link rel="stylesheet" href="exam.css">
	<link href="https://fonts.googleapis.com/css?family=Roboto&display=swap" rel="stylesheet">
	
</head>

<body>
	
	<h3>
	EXSC 362-Biomechanics and Kinesiology<br>
	Final Exam<br>
	Instructor: Iain Hunter<br>
	Use g = -9.8 m/s/s<br>
	</h3>
	
		<ol>
			<!--  Problem 1  -->
<p>
	<li>A <div id="prob1-1"></div>-kg person is placed in the water. He displaces <div id="prob1-2"></div> N of water. What is the buoyant force working on him?
		 <ol type="a">
			 <li><div id="answer1-1"></div> kg</li>
			 <li><div id="answer1-2"></div> N</li>
			 <li><div id="answer1-3"></div> N</li>
			 <li><div id="answer1-4"></div> kg</li>
		</ol>
	</li>		 
</p>

			<!--  Problem 2  -->
	<p>
		<li>A skier is going down a <div id="prob2-1"></div> degree grade. His mass with his equipment is <div id="prob2-2"></div> kg. Using a drag coefficient of <div id="prob2-3"></div>, an area of <div id="prob2-4"></div> m<sup>2</sup>, and an air density of <div id="prob2-5"></div> kg/m<sup>3</sup>, what will be his terminal velocity (use g=-9.8 m/s<sup>2</sup>)? Ignore any ground frictional forces in this problem.
		 <ol type="a">
			 <li><div id="answer2-1"></div> m/s</li>
			 <li><div id="answer2-2"></div> m/s</li>
			 <li><div id="answer2-3"></div> m/s</li>
			 <li><div id="answer2-4"></div> m/s</li>
		</ol>
	</li>
	</p>

			<!--  Problem 3  -->
	<p>
		<li>Which type of stress can cortical bone handle the <div id="prob3-1"></div> magnitudes before failure?
		 <ol type="a">
			 <li>Compressive</li>
			 <li>Tensile</li>
			 <li>Shear</li>
		</ol>
	</li>
	</p>
			
			<!--  Problem 4  -->
	<p>
		<li>Which location on the graph represents the <div id="prob4-1"></div>?<br>
<img src="../images/stressstrainexam.png" style="max-width: 200px; height: auto;">
			 <ol type="a">
				 <li>A</li>
				 <li>B</li>
				 <li>C</li>
				 <li>D</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 5  -->
	<p>
		<li><div id="prob5-1"></div> will mainly affect which variable from the drag force equation?
			 <ol type="a">
				 <li>C<sub>D</sub></li>
				 <li>&rho;</li>
				 <li>A</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 6  -->
	<p>
		<li>The angular velocity at the point of release during a hammer throw was <div id="prob6-1"></div> deg/s. The radius was <div id="prob6-2"></div> m. What was the centripetal acceleration just prior to release?
			 <ol type="a">
				 <li><div id="answer6-1"></div> m/s<sup>2</sup></li>
				 <li><div id="answer6-2"></div> m/s<sup>2</sup></li>
				 <li><div id="answer6-3"></div> m/s<sup>2</sup></li>
				 <li><div id="answer6-4"></div> m/s<sup>2</sup></li>
			</ol>
		</li>		 
	</p>			
			
			
			<!--  Problem 7  -->
	<p>
		<li><div id="prob7-1"></div>
			 <ol type="a">
				 <li>Angular velocity</li>
				 <li>Angular momentum</li>
				 <li>Radius of gyration</li>
				 <li>All of these will change</li>
			</ol>
		</li>		 
	</p>		
			
			<!--  Problem 8  -->
	<p>
		<li>The perpendicular distance from the joint center of the ankle to the line of force through the Achilles tendon is <div id="prob8-1"></div> cm. The ground is pushing on the forefoot at a perpendicular distance to the ankle joint of <div id="prob8-2"></div> cm. What is the mechanical advantage of this lever system?
			 <ol type="a">
				 <li><div id="answer8-1"></div></li>
				 <li><div id="answer8-2"></div></li>
				 <li><div id="answer8-3"></div></li>
				 <li><div id="answer8-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 9  -->
	<p>
		<li>The center of mass of someone’s thigh, shank, and foot are located at the following coordinates: Thigh (<div id="prob9-1"></div>, <div id="prob9-2"></div>), shank (<div id="prob9-3"></div>, <div id="prob9-4"></div>), and foot (<div id="prob9-5"></div>, <div id="prob9-6"></div>). If the masses of them are respectively 9.6, 2.9, 0.9 kg, where it the location of the center of mass of the entire leg?
			 <ol type="a">
				 <li><div id="answer9-1"></div></li>
				 <li><div id="answer9-2"></div></li>
				 <li><div id="answer9-3"></div></li>
				 <li><div id="answer9-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 10  -->
	<p>
		<li>What is the horizontal position of the center of mass the forearm in the following example? The wrist is located at (<div id="prob10-1"></div>, <div id="prob10-2"></div>). The elbow is located at (<div id="prob10-3"></div>, <div id="prob10-4"></div>). The length percent for the forearm is 43.4%.
			 <ol type="a">
				 <li><div id="answer10-1"></div></li>
				 <li><div id="answer10-2"></div></li>
				 <li><div id="answer10-3"></div></li>
				 <li><div id="answer10-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 11  -->
	<p>
		<li>What is the primary axis and plane of the <div id="prob11-1"></div>
			 <ol type="a">
				 <li>Transverse axis/Sagittal plane</li>
				 <li>Anterior-posterior axis / Anterior-posterior plane</li>
				 <li>Longitudinal axis / Transverse plane</li>
				 <li>Anterior-posterior axis / Frontal plane</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 12  -->
	<p>
		<li><div id="prob12-1"></div>
			 <ol type="a">
				 <li><div id="answer12-1"></div></li>
				 <li><div id="answer12-2"></div></li>
				 <li><div id="answer12-3"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 13  -->
	<p>
		<li><div id="prob13-1"></div>
			 <ol type="a">
				 <li><div id="answer13-1"></div></li>
				 <li><div id="answer13-2"></div></li>
				 <li><div id="answer13-3"></div</li>
				 <li><div id="answer13-4"></div></li>
			</ol>
		</li>		 
	</p>	
			
			<!--  Problem 14  -->
	<p>
		<li>A <div id="prob14-1"></div> m/s headwind is present during an <div id="prob14-2"></div> km time trial cycling race. If the cyclist wishes to ride a constant overground speed to finish the race in <div id="prob14-3"></div> minutes, how much work will she do against the air throughout the race? Coefficient of drag = 0.8. Frontal surface area = 1.0 m<sup>2</sup>. Air density = 1.2 kg/m<sup>3</sup>.
			 <ol type="a">
				 <li><div id="answer14-1"></div> J</li>
				 <li><div id="answer14-2"></div> J</li>
				 <li><div id="answer14-3"></div> J</li>
				 <li><div id="answer14-4"></div> J</li>
			</ol>
		</li>		 
	</p>
			
			<!--  Problem 15  -->
	<p>
		<li>During a dive, the angular velocity at the time the diver left the board was <div id="prob15-1"></div> deg/s and the radius of gyration was <div id="prob15-2"></div> m. The diver then tucked, decreasing the radius of gyration to <div id="prob15-3"></div> m. What is the new angular velocity?
			 <ol type="a">
				 <li><div id="answer15-1"></div> deg/s</li>
				 <li><div id="answer15-2"></div> deg/s</li>
				 <li><div id="answer15-3"></div> deg/s</li>
				 <li><div id="answer15-4"></div> deg/s</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 16  -->
	<p>
		<li>A leg is swinging through knee extension at <div id="prob16-1"></div> deg/s. To stop the knee extension in <div id="prob16-2"></div> s, how much torque must be generated by the knee flexors if the angular inertia of the lower leg and foot is <div id="prob16-3"></div> kgm<sup>2</sup>? Consider the extension direction positive.
			 <ol type="a">
				 <li><div id="answer16-1"></div> Nm</li>
				 <li><div id="answer16-2"></div> Nm</li>
				 <li><div id="answer16-3"></div> Nm</li>
				 <li><div id="answer16-4"></div> Nm</li>
				 <li><div id="answer16-5"></div> Nm</li>
				 <li><div id="answer16-6"></div> Nm</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 17  -->
	<p>
		<li><div id="prob17-1"></div>
			 <ol type="a">
				 <li><div id="answer17-1"></div></li>
				 <li><div id="answer17-2"></div></li>
				 <li><div id="answer17-3"></div></li>
				 <li><div id="answer17-4"></div></li>
			</ol>
		</li>		 
	</p>
			
			<!--  Problem 18  -->
	<p>
		<li><div id="prob18-1"></div>
			 <ol type="a">
				 <li><div id="answer18-1"></div></li>
				 <li><div id="answer18-2"></div></li>
				 <li><div id="answer18-3"></div></li>
				 <li><div id="answer18-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 19  -->
	<p>
		<li><div id="prob19-1"></div>
			 <ol type="a">
				 <li><div id="answer19-1"></div></li>
				 <li><div id="answer19-2"></div></li>
				 <li><div id="answer19-3"></div></li>
				 <li><div id="answer19-4"></div></li>
			</ol>
		</li>		 
	</p>				
			
			<!--  Problem 20  -->
	<p>
		<li>While landing from a vertical jump, an Achilles tendon has a cross-sectional area of <div id="prob20-1"></div> cm<sup>2</sup> and has a force of <div id="prob20-2"></div> N placed upon it. What is the stress?
			 <ol type="a">
				 <li><div id="answer20-1"></div> Pa</li>
				 <li><div id="answer20-2"></div> Pa</li>
				 <li><div id="answer20-3"></div> Pa</li>
				 <li><div id="answer20-4"></div> Pa</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 21  -->
	<p>
		<li><div id="prob21-1"></div>
			 <ol type="a">
				 <li>A fluid force that causes spinning objects from a high pressure side to a lower pressure side</li>
				 <li>Faster moving fluids exert less pressure laterally than do slower moving fluids</li>
				 <li>A component of drag force due to the friction between the object and the fluid passing by</li>
				 <li>A component of drag force due to the shape of an object</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 22  -->
	<p>
		<li>Which words belong in the blanks of the following chart representing a discus throw?<br><div id="prob22-1"></div>
			 <ol type="a">
				 <li><div id="answer22-1"></div></li>
				 <li><div id="answer22-2"></div></li>
				 <li><div id="answer22-3"></div></li>
				 <li><div id="answer22-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 23  -->
	<p>
		<li><div id="prob23-1"></div>
			 <ol type="a">
				 <li>A greater force, but lower range of motion</li>
				 <li>Less force and a lower range of motion</li>
				 <li>Less force, but a greater range of motion</li>
				 <li>A greater force and range of motion</li>
			</ol>
		</li>		 
	</p>			
					
			<!--  Problem 24  -->
	<p>
		<li><div id="prob24-1"></div>
			 <ol type="a">
				 <li><div id="answer24-1"></div></li>
				 <li><div id="answer24-2"></div></li>
				 <li><div id="answer24-3"></div></li>
				 <li><div id="answer24-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 25  -->
	<p>
		<li><div id="prob25-1"></div>
			 <ol type="a">
				 <li><div id="answer25-1"></div></li>
				 <li><div id="answer25-2"></div></li>
				 <li><div id="answer25-3"></div></li>
				 <li><div id="answer25-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 26  -->
	<p>
		<li>Which of the following is considered an extrinsic factor relating to injury?
			 <ol type="a">
				 <li><div id="answer26-1"></div></li>
				 <li><div id="answer26-2"></div></li>
				 <li><div id="answer26-3"></div></li>
				 <li><div id="answer26-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 27  -->
	<p>
		<li>A 0.4 kg baseball bat has a radius of gyration about a transverse axis through its center of gravity of <div id="prob27-1"></div> m. When a player swings, the axis of rotation is <div id="prob27-2"></div> m from the center of gravity of the baseball bat. What is the moment of inertia relative to the swing axis?
			 <ol type="a">
				 <li><div id="answer27-1"></div> kgm<sup>2</sup></li>
				 <li><div id="answer27-2"></div> kgm<sup>2</sup></li>
				 <li><div id="answer27-3"></div> kgm<sup>2</sup></li>
				 <li><div id="answer27-4"></div> kgm<sup>2</sup></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 28  -->
	<p>
		<li><div id="prob28-1"></div>
			 <ol type="a">
				 <li><div id="answer28-1"></div></li>
				 <li><div id="answer28-2"></div></li>
				 <li><div id="answer28-3"></div></li>
				 <li><div id="answer28-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 29  -->
	<p>
		<li><div id="prob29-1"></div>
			 <ol type="a">
				 <li><div id="answer29-1"></div></li>
				 <li><div id="answer29-2"></div></li>
				 <li><div id="answer29-3"></div></li>
				 <li><div id="answer29-4"></div></li>
			</ol>
		</li>		 
	</p>
			<!--  Problem 30  -->
	<p>
		<li><div id="prob30-1"></div>
			 <ol type="a">
				 <li>First</li>
				 <li>Second</li>
				 <li>Third</li>	 
				 <li>Fourth</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 31  -->
	<p>
		<li>A baseball bat swings with a linear velocity of <div id="prob31-1"></div> m/s. If the radius of rotation is <div id="prob31-2"></div> m, what is the angular velocity in deg/s?
			 <ol type="a">
				 <li><div id="answer31-1"></div> deg/s</li>
				 <li><div id="answer31-2"></div> deg/s</li>
				 <li><div id="answer31-3"></div> deg/s</li>
				 <li><div id="answer31-4"></div> deg/s</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 32  -->
	<p>
		<li>The resting length of an Achilles tendon it <div id="prob32-1"></div> cm. What is the strain if it is stretched to <div id="prob32-2"></div> cm?
			 <ol type="a">
				 <li><div id="answer32-1"></div>%</li>
				 <li><div id="answer32-2"></div>%</li>
				 <li><div id="answer32-3"></div>%</li>
				 <li><div id="answer32-4"></div>%</li>
			</ol>
		</li>		 
	</p>			
			
			<!--   Intro to table   -->
	<p>
		 Use the following table to answer the next seven questions.
	</p>
			<div id="table-1"></div>
			
			
			
			<!--  Problem 33  -->
	<p>
		<li>What belongs in the cell with the number 33 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer33-1"></div></li>
				 <li><div id="answer33-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer33-3"></div></li>
				 <li><div id="answer33-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
<!--  Problem 34  -->
	<p>
		<li>What belongs in the cell with the number 34 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer34-1"></div></li>
				 <li><div id="answer34-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer34-3"></div></li>
				 <li><div id="answer34-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 35  -->
	<p>
		<li>What belongs in the cell with the number 35 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer35-1"></div></li>
				 <li><div id="answer35-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer35-3"></div></li>
				 <li><div id="answer35-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 36  -->
	<p>
		<li>What belongs in the cell with the number 36 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer36-1"></div></li>
				 <li><div id="answer36-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer36-3"></div></li>
				 <li><div id="answer36-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 37  -->
	<p>
		<li>What belongs in the cell with the number 37 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer37-1"></div></li>
				 <li><div id="answer37-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer37-3"></div></li>
				 <li><div id="answer37-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 38  -->
	<p>
		<li>What belongs in the cell with the number 38 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer38-1"></div></li>
				 <li><div id="answer38-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer38-3"></div></li>
				 <li><div id="answer38-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 39  -->
	<p>
		<li>What belongs in the cell with the number 39 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer39-1"></div></li>
				 <li><div id="answer39-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer39-3"></div></li>
				 <li><div id="answer39-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 40  -->
	<p>
		<li>What belongs in the cell with the number 40 in it?
			 <ol type="a">
				 <li>Flexion</li>
				 <li>Extension</li>
				 <li><div id="answer40-1"></div></li>
				 <li><div id="answer40-2"></div></li>
				 <li>Concentric</li>
				 <li>Eccentric</li>
				 <li>Flexors</li>
				 <li>Extensors</li>
				 <li><div id="answer40-3"></div></li>
				 <li><div id="answer40-4"></div></li>
			</ol>
		</li>		 
	</p>			
		
				<!--  Problem 41  -->
	<p>
		<li><div id="prob41-1"></div>
			 <ol type="a">
				 <li><div id="answer41-1"></div></li>
				 <li><div id="answer41-2"></div></li>
				 <li><div id="answer41-3"></div></li>
				 <li><div id="answer41-4"></div></li>
			</ol>
		</li>		 
	</p>	
			
			
	</ol>

	<p>&nbsp;</p>
	<p>&nbsp;</p>
	<p>&nbsp;</p>
	<p>&nbsp;</p>
	<p>&nbsp;</p>


	
	<h3>Answer Key</h3>
	<div id="answerkey"></div>
	
<script>
function loadJS(src, callback) {
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onreadystatechange = s.onload = function() {
        var state = s.readyState;
        if (!callback.done && (!state || /loaded|complete/.test(state))) {
            callback.done = true;
            callback();
        }
    };
    document.getElementsByTagName('head')[0].appendChild(s);
}
loadJS('final.js', function() { 
    // put your code here to run after script is loaded
	loadData();
});
</script>
	
</body>
</html>
