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
<title>Midterm Creator</title>
	
	<script src="midterm.js"></script>
	<link rel="stylesheet" href="exam.css">
	<link href="https://fonts.googleapis.com/css?family=Roboto&display=swap" rel="stylesheet">
	
</head>

<body>
	
	<h3>
	EXSC 362-Biomechanics and Kinesiology<br>
	Midcourse Exam<br>
	Instructor: Iain Hunter<br>
	Use g = -9.8 m/s/s<br>
	</h3>
	
		<ol>
			<!--  Problem 1  -->
<p>
	<li>The mass of an astronaut is <div id="prob1-1"></div> kg on the moon. What will be his weight be on earth?
		 <ol type="a">
			 <li><div id="answer1-1"></div> N</li>
			 <li><div id="answer1-2"></div> kg</li>
			 <li><div id="answer1-3"></div> N</li>
			 <li><div id="answer1-4"></div> N</li>
		</ol>
	</li>		 
</p>

			<!--  Problem 2  -->
	<p>
		<li>Which of the curves shown below describes best the <div id="prob2-1"></div>?
		 <ol id="position" type="a">
			 <li><img src="images/position1.png" alt=""></li>
			 <li><img src="images/position2.png" alt=""></li>
			 <li><img src="images/position3.png" alt=""></li>
			 <li><img src="images/position4.png" alt=""></li>
			 <li><img src="images/position5.png" alt=""></li>
		</ol>
	</li>
	</p>
			<p>&nbsp;</p>
			<p>&nbsp;</p>
			<p>&nbsp;</p>

			<p>&nbsp;</p>
			<!--  Problem 3  -->
				<p>
		<li>What are the units for <div id="prob3-1"></div>?
		 <ol type="a">
			 <li><div id="answer3-1"></div>J</li>
			 <li><div id="answer3-2"></div>kgm/s</li>
			 <li><div id="answer3-3"></div>W</li>
			 <li><div id="answer3-4"></div>N</li>
		</ol>
	</li>
	</p>
			
			<!--  Problem 4  -->
	<p>
		<li>At one point of his running motion, a runner creates <div id="prob4-1"></div> N of horizontal force between his shoe and the ground. The coefficient of static friction between the shoe and the ground is <div id="prob4-2"></div>. How much vertical force must be exerted at this point to keep the runner from slipping?
			 <ol type="a">
				 <li><div id="answer4-1"></div> N</li>
				 <li><div id="answer4-2"></div> N</li>
				 <li><div id="answer4-3"></div> N</li>
				 <li><div id="answer4-4"></div> N</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 5  -->
	<p>
		<li>A weightlifter holds a barbell over his head. The person weighs <div id="prob5-1"></div> lb. The measured ground reaction force is <div id="prob5-2"></div> N. What must be the mass of the barbell for the person to be in equilibrium?
			 <ol type="a">
				 <li><div id="answer5-1"></div> kg</li>
				 <li><div id="answer5-2"></div> kg</li>
				 <li><div id="answer5-3"></div> kg</li>
				 <li><div id="answer5-4"></div> kg</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 6  -->
	<p>
		<li>Javan completes a <div id="prob6-1"></div> mile snowboard cross course in <div id="prob6-2"></div> min <div id="prob6-3"></div> seconds. The straight-line distance from start to finish is <div id="prob6-4"></div> miles. What is his average speed?
			 <ol type="a">
				 <li><div id="answer6-1"></div> m/s</li>
				 <li><div id="answer6-2"></div> m/s</li>
				 <li><div id="answer6-3"></div> m/s</li>
				 <li><div id="answer6-4"></div> m/s</li>
			</ol>
		</li>		 
	</p>			
			
			
			<!--  Problem 7  -->
	<p>
		<li><div id="prob7-1"></div>
			 <ol type="a">
				 <li>Rectilinear translation</li>
				 <li>Curvilinear translation</li>
				 <li>Angular motion</li>
				 <li>General motion</li>
			</ol>
		</li>		 
	</p>		
			
			<!--  Problem 8  -->
	<p>
		<li>Steve throws at football at an angle of <div id="prob8-1"></div>&deg; relative to horizontal and with an initial velocity of <div id="prob8-2"></div> m/s.  Ignoring air resistance, what will be the peak height relative to the ground if it is released from a height of 1.5m?
			 <ol type="a">
				 <li><div id="answer8-1"></div> m</li>
				 <li><div id="answer8-2"></div> m</li>
				 <li><div id="answer8-3"></div> m</li>
				 <li><div id="answer8-4"></div> m</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 9  -->
	<p>
		<li>A basketball is shot at an angle of <div id="prob9-1"></div>&deg; relative to horizontal and with an initial velocity of <div id="prob9-2"></div> m/s.  What will be the initial horizontal velocity?
			 <ol type="a">
				 <li><div id="answer9-1"></div> m/s</li>
				 <li><div id="answer9-2"></div> m/s</li>
				 <li><div id="answer9-3"></div> m/s</li>
				 <li><div id="answer9-4"></div> m/s</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 10  -->
	<p>
		<li>A baseball is thrown at an angle of <div id="prob10-1"></div>&deg; relative to horizontal and with an initial velocity of <div id="prob10-2"></div> m/s. Assuming it is caught at the height it was thrown, what will be the flight time be (assume negligible air resistance)?
			 <ol type="a">
				 <li><div id="answer10-1"></div> s</li>
				 <li><div id="answer10-2"></div> s</li>
				 <li><div id="answer10-3"></div> s</li>
				 <li><div id="answer10-4"></div> s</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 11  -->
	<p>
		<li>A football is thrown at an angle of <div id="prob11-1"></div>&deg; relative to horizontal and with an initial velocity of <div id="prob11-2"></div> m/s. Assuming it is caught at the height it was thrown, what will be the horizontal displacement (assume negligible air resistance)?
			 <ol type="a">
				 <li><div id="answer11-1"></div> m</li>
				 <li><div id="answer11-2"></div> m</li>
				 <li><div id="answer11-3"></div> m</li>
				 <li><div id="answer11-4"></div> m</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 12  -->
	<p>
		<li>A sky-diver drops out of a plane with an initial velocity of 0 m/s. Ignoring the effects of air resistance, how far below where he jumped out will he be after <div id="prob12-1"></div> seconds?
			 <ol type="a">
				 <li><div id="answer12-1"></div> m below the plane</li>
				 <li><div id="answer12-2"></div> m below the plane</li>
				 <li><div id="answer12-3"></div> m below the plane</li>
				 <li><div id="answer12-4"></div> m below the plane</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 13  -->
	<p>
		<li>A sky-diver drops out of a plane with an initial velocity of 0 m/s. Ignoring the effects of air resistance, what will his velocity be after <div id="prob13-1"></div> seconds (the negative direction is downwards)?
			 <ol type="a">
				 <li><div id="answer13-1"></div> m/s</li>
				 <li><div id="answer13-2"></div> m/s</li>
				 <li><div id="answer13-3"></div> m/s</li>
				 <li><div id="answer13-4"></div> m/s</li>
			</ol>
		</li>		 
	</p>	
			
			<!--  Problem 14  -->
	<p>
		<li>Someone completes a biathlon (0.5 km swim and 5 km run). The swim is completed at an average of <div id="prob14-1"></div> m/s and the run is completed at an average of <div id="prob14-2"></div> m/s. What is the average speed?
			 <ol type="a">
				 <li><div id="answer14-1"></div> m/s</li>
				 <li><div id="answer14-2"></div> m/s</li>
				 <li><div id="answer14-3"></div> m/s</li>
				 <li><div id="answer14-4"></div> m/s</li>
			</ol>
		</li>		 
	</p>
			
			<!--  Problem 15  -->
	<p>
		<li>A shot put leaves a throwers hand <div id="prob15-1"></div> m above the ground with a velocity of <div id="prob15-2"></div> m/s at <div id="prob15-3"></div> &deg;. What is the flight time?
			 <ol type="a">
				 <li><div id="answer15-1"></div> s</li>
				 <li><div id="answer15-2"></div> s</li>
				 <li><div id="answer15-3"></div> s</li>
				 <li><div id="answer15-4"></div> s</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 16  -->
	<p>
		<li>Someone runs a <div id="prob16-1"></div> km race that starts and finishes <div id="prob16-2"></div> km apart. The race distance is:
			 <ol type="a">
				 <li><div id="answer16-1"></div> km</li>
				 <li><div id="answer16-2"></div> km</li>
				 <li><div id="answer16-3"></div> km</li>
				 <li><div id="answer16-4"></div> km</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 17  -->
	<p>
		<li>Which of the following is true about the vertical velocity and acceleration at the high point of a shot put:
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
		<li>The branch of dynamics concerned with the description of motion:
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
		<li>Which of Newton’s laws says <div id="prob19-1"></div>?
			 <ol type="a">
				 <li>First</li>
				 <li>Second</li>
				 <li>Third</li>
			</ol>
		</li>		 
	</p>				
			
			<!--  Problem 20  -->
	<p>
		<li><div id="prob20-1"></div>
			 <ol type="a">
				 <li>Yes</li>
				 <li>No</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 21  -->
	<p>
		<li><div id="prob21-1"></div>is total <b>mechanical energy</b> conserved?
			 <ol type="a">
				 <li>Yes</li>
				 <li>No</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 22  -->
	<p>
		<li><div id="prob22-1"></div>is total <b>momentum</b> conserved?
			 <ol type="a">
				 <li>Yes</li>
				 <li>No</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 23  -->
	<p>
		<li>A <div id="prob23-1"></div>-kg baseball was moving <div id="prob23-2"></div> mph prior to contacting a bat. An average force of <div id="prob23-3"></div> N was applied by the bat for <div id="prob23-4"></div> s. The ball was hit in exactly the opposite direction to the pitch. What was the final velocity of the ball?
			 <ol type="a">
				 <li><div id="answer23-1"></div> mph</li>
				 <li><div id="answer23-2"></div> mph</li>
				 <li><div id="answer23-3"></div> mph</li>
				 <li><div id="answer23-4"></div> mph</li>
			</ol>
		</li>		 
	</p>			
					
			<!--  Problem 24  -->
	<p>
		<li>A skateboarder is rolling down a <div id="prob24-1"></div>&deg; slope. The mass of the skateboard and skateboarder is <div id="prob24-2"></div> kg. The rolling friction between the skateboard wheels and the concrete is <div id="prob24-3"></div> N acting backward against the skateboard. The drag force due to air resistance is <div id="prob24-4"></div> N acting backward against the skateboarder. What is the acceleration of the skateboarder?
			 <ol type="a">
				 <li><div id="answer24-1"></div> m/s<sup>2</sup> in the direction of the slope</li>
				 <li><div id="answer24-2"></div> m/s<sup>2</sup> in the direction of the slope</li>
				 <li><div id="answer24-3"></div> m/s<sup>2</sup> in the direction of the slope</li>
				 <li><div id="answer24-4"></div> m/s<sup>2</sup> in the direction of the slope</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 25  -->
	<p>
		<li>A <div id="prob25-1"></div>-kg gymnast is performing a giant swing. The velocity of her center of mass is <div id="prob25-2"></div> m/s. The height of her center of mass is <div id="prob25-3"></div> m. Her body is stretched <div id="prob25-4"></div> cm with a stiffness constant of <div id="prob25-5"></div> kN/m. What is her total mechanical energy?
			 <ol type="a">
				 <li><div id="answer25-1"></div> J</li>
				 <li><div id="answer25-2"></div> J</li>
				 <li><div id="answer25-3"></div> J</li>
				 <li><div id="answer25-4"></div> J</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 26  -->
	<p>
		<li>A <div id="prob26-1"></div>-kg pole vaulter has a horizontal velocity of <div id="prob26-2"></div> m/s at the completion of his approach and his center of gravity is <div id="prob26-3"></div> m high. Estimate how high he should be able to bring his center of gravity if all of his kinetic and gravitational potential energy is converted to gravitational potential energy. Ignore the mass of the pole in this problem.
			 <ol type="a">
				 <li><div id="answer26-1"></div> m</li>
				 <li><div id="answer26-2"></div> m</li>
				 <li><div id="answer26-3"></div> m</li>
				 <li><div id="answer26-4"></div> m</li>
			</ol>
		</li>		 
	</p>			
		
			<!--  Problem 27  -->
	<p>
		<li>The initial velocity of a golf ball is zero and its final velocity is <div id="prob27-1"></div> mph. The club head is traveling <div id="prob27-2"></div> mph before the impact and <div id="prob27-3"></div> mph after the impact. What is the coefficient of restitution between the ball and club?
			 <ol type="a">
				 <li><div id="answer27-1"></div></li>
				 <li><div id="answer27-2"></div></li>
				 <li><div id="answer27-3"></div></li>
				 <li><div id="answer27-4"></div></li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 28  -->
	<p>
		<li><div id="prob28-1"></div>
			 <ol type="a">
				 <li>Positive</li>
				 <li>Negative</li>
				 <li>Zero</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 29  -->
	<p>
		<li>A shot putter applies an average force of <div id="prob29-1"></div> N through a displacement of <div id="prob29-2"></div> m in the direction of the force in <div id="prob29-3"></div> s. What is the average power during this time?
			 <ol type="a">
				 <li><div id="answer29-1"></div> W</li>
				 <li><div id="answer29-2"></div> W</li>
				 <li><div id="answer29-3"></div> W</li>
				 <li><div id="answer29-4"></div> W</li>
			</ol>
		</li>		 
	</p>
			<!--  Problem 30  -->
	<p>
		<li>Which person has a greater magnitude of linear momentum?
			 <ol type="a">
				 <li><div id="answer30-1"></div></li>
				 <li><div id="answer30-2"></div></li>
				 <li><div id="answer30-3"></div></li>	 
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 31  -->
	<p>
		<li>During football practice, Harvey tries to push a <div id="prob31-1"></div> pound sled. The coefficients of static and dynamic friction are <div id="prob31-2"></div> and <div id="prob31-3"></div> respectively. How much horizontal force must be applied to start the sled moving?
			 <ol type="a">
				 <li><div id="answer31-1"></div> N</li>
				 <li><div id="answer31-2"></div> N</li>
				 <li><div id="answer31-3"></div> N</li>
				 <li><div id="answer31-4"></div> N</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 32  -->
	<p>
		<li>A <div id="prob32-1"></div>-lb student lands from a vertical jump and immediately jumps vertically again. The average vertical ground reaction force is <div id="prob32-2"></div> N which is applied for <div id="prob32-3"></div> s. He was moving <div id="prob32-4"></div> m/s downwards when he first contacted the ground. If his center of mass is <div id="prob32-5"></div> m above the ground when he leaves the ground, how high above the ground will his center of mass get?
			 <ol type="a">
				 <li><div id="answer32-1"></div> m</li>
				 <li><div id="answer32-2"></div> m</li>
				 <li><div id="answer32-3"></div> m</li>
				 <li><div id="answer32-4"></div> m</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 33  -->
	<p>
		<li>A <div id="prob33-1"></div> kg runner experiences a <div id="prob33-2"></div> m/s headwind causing air resistance of <div id="prob33-3"></div> N. During the heelstrike, he exerts an anterior-posterior force of <div id="prob33-4"></div> N. The vertical ground reaction force at this time was <div id="prob33-5"></div> N. What is the magnitude of the resultant force?
			 <ol type="a">
				 <li><div id="answer33-1"></div> N</li>
				 <li><div id="answer33-2"></div> N</li>
				 <li><div id="answer33-3"></div> N</li>
				 <li><div id="answer33-4"></div> N</li>
			</ol>
		</li>		 
	</p>			
			
			<!--  Problem 34  -->
	<p>
		<li>A volleyball player (weight = -<div id="prob34-1"></div> N) lands from a spike attempt and immediately jumps up to try for a block. When she first contacts the ground, she is moving at <div id="prob34-2"></div> m/s, and then as she leaves the ground for the block she is moving at <div id="prob34-3"></div> m/s. Her change in energy is:
			 <ol type="a">
				 <li><div id="answer34-1"></div> J</li>
				 <li><div id="answer34-2"></div> J</li>
				 <li><div id="answer34-3"></div> J</li>
				 <li><div id="answer34-4"></div> J</li>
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
loadJS('midterm.js', function() { 
    // put your code here to run after script is loaded
	loadData();
});
</script>
	
</body>
</html>
