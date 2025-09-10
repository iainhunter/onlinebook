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
    // a username is user submitted content we must use htmlentities on it before displaying it to the user.


?>

<!DOCTYPE html>
<html lang="en">

<head>
    <title>Angular Kinematics</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">

	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probangularkinematics.js"></script>
	<script src="js/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	<script src="https://polyfill.io/v3/polyfill.min.js?features=es6"></script>
	<script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>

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
		<p>Chapter 8: Angular Kinematics</p>
		<div id="menubar"></div>
    </div>

	<div class="left">
		<h1> Chapter 8: Angular Kinematics</h1>
        <h2>Objectives</h2>

    <ul>
      <li>Demonstrate the connection between linear and angular velocity</li>
      <li>Determine how centripetal accleration increases as angular velocity and radius increase</li>
    </ul>

    

		<p>&nbsp;</p>
		<h2>Introduction</h2>
    
		<div id="content01"></div>

		<p>&nbsp;</p><h2>Connection Between Linear and Angular Kinematics</h2>
     <table width="351" border="0">
       <tr>
         <td width="130"><strong>Linear</strong></td>
         <td width="201"><strong>Angular</strong></td>
       </tr>
       <tr>
         <td>x position</td>
         <td>&theta; angle</td>
       </tr>
       <tr>
         <td>v velocity</td>
         <td>&omega; angular velocity</td>
       </tr>
       <tr>
         <td>a acceleration</td>
         <td>&alpha; angular acceleration</td>
       </tr>
     </table>
    <p><span class="Definitions">Angular velocity</span> and <span class="Definitions">accelerations</span> are calculated in a way very similar to linear motion (change in position or velocity divided by change in time, <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/angvel equation.gif" /></span></a></span> and <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="angular acceleration equals change in angular velocity divided by change in time" src="images/angacc equation.gif" /></span></a></span>).</p>
    <p>The standard label for angular position for the SI unit system is the radian. All of the formulas in this chapter require calculations to be completed using radians. There are 2 &pi; radians in a full circle (360&deg;). Converting from radians to degrees will require multiplying by 360&deg;/2&pi; or 180&deg;/&pi;. Converting from degrees to radians will require multiplying by 2&pi;/360&deg; or &pi;/180&deg;.</p>
<p>&nbsp;</p><h2>Linear Velocity Based upon Angular Velocity</h2>
    <p>Even when an object is rotating, any point on the object can be described with a linear velocity. The further away from the axis of rotation, the greater the linear velocity will be (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="" src="images/linangvel.gif" /></span></a></span>).</p>
    <p>This is useful to think about with golf clubs. As long as the same angular velocity can be generated, the longer the club, the greater the clubhead speed can be (<span class="Examples">Video 1</span>).</p>

    <div class="iframe-container">
		<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5071348984001" allowfullscreen ebkitallowfullscreen mozallowfullscreen></iframe>
		</div>
<br />

<strong>Video 1:</strong> The connection between angular velocity, radius, and linear velocity demonstrated through golf swings.
<p>&nbsp;</p>


    <p>&nbsp;</p><h2>Centripetal Acceleration</h2><table border="0" cellpadding="14" align="Right"><tr><td><img src="images/hammer accel.jpg"  width="390" height="height" style="max-width: 100%" alt="A hammer thrower from the top view with arrows showing angular velocity curving in the direction of the throw and tangential acceleration towards the axis of rotation"/></td></tr><tr>
      <td><p><strong>Figure 1:</strong> A top view of a hammer thrower rotating.</p></td></tr></table>
    <p>When an object is rotating around some axis, there is an acceleration towards that axis of rotation equal to the angular velocity squared multiplied by the radius of rotation (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/centripetal.gif" /></span></a></span>). As the hammer thrower in <span class="Figures">Figure 1 </span>continues to rotate, he must generate very large forces to create the <span class="Definitions">centripetal acceleration</span> that will keep the hammer rotating. Newton's third law of motion states that every action has an equal and opposite reaction. In this case the reaction to the centripetal force is called <span class="Definitions">centrifugal force</span> and is directed away from the axis of rotation.
    </p>
    <p>&nbsp;</p><h2>Tangential Acceleration</h2>
When someone swings a golf club, the linear velocity at the top of the swing is close to zero. When the point of contact with the ball occurs, a professional golfer may want a clubhead linear velocity of 120 mph. Even though the clubhead is following a curved path on the way down, at any given instant in time, a linear velocity and acceleration can be described as <span class="Definitions">tangential</span> (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 5<span><img alt="" src="images/tangentialacc.gif" /></span></a></span>).
    <p>&nbsp;</p><h2>Application</h2>
<p>The centripetal force in the hammer can be enormous. Suppose the thrower in <span class="Examples">Example 1</span> reaches an angular velocity of 24.5 rad/s (1406 deg/s) with a radius of rotation for the hammer head of 1.1 m. Using that angular velocity and radius with&nbsp;<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="" src="images/linangvel.gif" /></span></a></span> and <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/angvel equation.gif" /></span></a></span>, gives a linear velocity of 27 m/s and a centripetal acceleration of 663 m/s<sup>2</sup>. The hammer has a mass of 4.0 kg for women. Using Newton's 2nd law of motion, the centripetal force will be F = ma = 4.0(663) = 2651 N. This may seem unbelievable. For most people this is. However, the best throwers in the world do reach these values in their performance. This huge centripetal force the athletes generate becomes easier to understand when one realizes that the mass of the body on the other side of the axis of rotation counters this force to keep the body and hammer balanced. </p>
<p>&nbsp;</p>
				<video style="height: auto; max-height: 640" controls>
  <source src="movies/hammer axis.mp4" type="video/mp4">
  <source src="movies/hammer axis.webm" type="video/webm">
  Your browser does not support HTML5 video.
</video>
<p>&nbsp;</p>
<p><strong>Example 1:</strong> Throwing the hammer. The yellow line represents the axis of rotation.</p>
    <p>Now, consider the effect of increasing angular velocity. The linear velocity will increase unless the radius decreases too much. The trouble comes with the fact that as angular velocity increases, so does the required centripetal acceleration (and corresponding centripetal force). This means the thrower must lean back even further to keep balanced, thus reducing the radius of rotation. This makes it increasingly difficult to continue increasing linear velocity as the throw progresses.</p>
<p>&nbsp;</p><h2>Conclusion</h2>
<p>The equations in this chapter demonstrate the connections between angular and linear velocities and accelerations. Some activities require an optimal radius to provide the greatest linear velocity (ex: hammer throwing), while others require a maximum radius (ex: a tennis serve). As you consider whether the activity requires a maximum linear velocity, you must decide what will be best for the radius length. In activities where maximum velocity is not the primary concern, a radius that minimizes metabolic cost or stress on the tissues may be ideal.</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>


            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                <h2>Equations</h2>
				
	\begin{flalign*}
	\large & \omega = \frac{\Delta \theta}{\Delta t} \\
	\end{flalign*}
				
    <h5>Equation 1: Angular velocity (rad/s) equals angular displacement (rad) divided by the change in time (s)</h5>
    <p>&nbsp;</p>
	\begin{flalign*}
	\large & \alpha = \frac{\Delta \omega}{\Delta t} \\
	\end{flalign*}				
				
    <h5>Equation 2: Angular acceleration (rad/s<sup>2</sup>) equals the change in angular velocity (rad/s) divided by the change in time (s).</h5>
    <p>&nbsp;</p>
	\begin{flalign*}
	\large & v = \omega r \\
	\end{flalign*}				
				
    <h5>Equation 3: Linear velocity (m/s) equals the product of angular velocity (rad/s) multiplied by the radius (m).</h5>
    <p>&nbsp;</p>
	\begin{flalign*}
	a_r= \omega^2 r \\
	\end{flalign*}				
				
    <h5>Equation 4: Centripetal acceleration (a<sub>r</sub>) is the acceleration directed towards the axis of rotation. It is equal to the angular velocity (&omega;) squared multiplied by the radius of rotation (r). The angular velocity must be entered in radians per second.</h5>
    <p>&nbsp;</p>
	\begin{flalign*}
	a_T= \alpha r \\
	\end{flalign*}	
				
<h5>Equation 5: Tangential acceleration is the linear acceleration of a point on a rotating object in the direction it is traveling at some instant in time. It is equal to the angular acceleration (&alpha;) multiplied by the radius of rotation (r). The angular acceleration must be entered in radians per second squared.</h5>
      <p>&nbsp;</p>
      <p>&nbsp;</p>

<h2>Practice</h2>

<!--Problem 1-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">
<p>Alice generates an angular velocity of<input class="inputBox" id="txt_Vel" type="text" value="3600" /> deg/s with a radius of rotation of <input class="inputBox" id="txt_Radius" type="text" value="0.5" /> m immediately before impact in a tennis serve.  What is the linear velocity of the racquet?</p>
</div>
<table border="0">
    <tbody>
        <tr>
            <td><!--Solve Button-->
            <button id="btn_Solve1">Show Answer</button></td>
            <!--New Problem Button-->
            <td><button id="btn_NewProblem1">New Problem</button></td>
        </tr>
    </tbody>
</table>
<table border="0">
    <!--Answer 1-->
    <tbody>
        <tr>
            <td align="right">
            <div class="problemText">Velocity (m/s):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer1" type="text" /></td>
        </tr>
        <tr>
            <td colspan="2"><input class="answerBox" id="txt_Solved1" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" /></td>
        </tr>
    </tbody>
</table>
<br />
<div class="inf" id="inf1"> Extra help </div>
<br />
<br />
<div class="article">
<div class="panel" id="panel1">
<p>Make sure you convert the angular velocity to radians per second so that you will get a result in meters per second.</p>
</div>
</div>
</div>
</div>
<br />
<!--Problem 2-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">
<p>Alice builds up to an angular velocity of&nbsp;<input class="inputBox" id="txt_AngVel" type="text" value="972" /> deg/s with a radius of rotation of <input class="inputBox" id="txt_Radius2" type="text" value="1.34" /> m. &nbsp;If the hammer has a mass of 4.0 kg, what centripetal force will be required for her to keep balanced?</p>
</div>
<table border="0">
    <tbody>
        <tr>
            <td><!--Solve Button-->
            <button id="btn_Solve2">Show Answer</button></td>
            <!--New Problem Button-->
            <td><button id="btn_NewProblem2">New Problem</button></td>
        </tr>
    </tbody>
</table>
<table border="0">
    <!--Answer 1-->
    <tbody>
        <tr>
            <td align="right">
            <div class="problemText">Force (N):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer2" type="text" /></td>
        </tr>
        <tr>
            <td colspan="2"><input class="answerBox" id="txt_Solved2" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" /></td>
        </tr>
    </tbody>
</table>
<br />
<div class="inf" id="inf2"> Extra help </div>
<br />
<br />
<div class="article">
<div class="panel" id="panel2">
<p>Make sure you convert the angular velocity to radians per second so that you will get an acceleration in meters per second squared. Then, use F=ma to finish the problem.</p>
</div>
</div>
</div>
</div>
<br />
<div class="cqProblem">
        <div class="main">
        	<div class="cqpanel">
                 <div id="cqtitle">
                     <h2>Concepts</h2>
                 </div>
                 <hr>
                            <div id="quiz">
                            <table><tr><td><button class="cqbutton" id="prev">
                                <a href="#" style="color: white; text-decoration: none;">Prev</a>
                            </button></td>
								<td><button class="cqbutton" id="next">
                                <a href="#" style="color: white; text-decoration: none;">Next</a>
                            </button></td></tr></table>
                            
                            <button class="cqbutton" id="start">
                                <a href="#" style="color: white; text-decoration: none;">Start Over</a>
                            </button>
							</div>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
             </div>
         </div>
     </div>

<p>&nbsp;</p>
<p>&nbsp;</p>
            </div>
</div>

            <div class="footer">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
            </div>
            <hr>
        </div>
    </div>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/jquery-1.11.3.min.js"></script>
    <script src="js/bootstrap.js"></script>
    <script type="text/javascript" src="js/quizangularkinematics.js"></script>
    <script>w3.includeHTML();</script>


<!-- Get Intro -->
<script type="text/javascript">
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
            document.getElementById('content01').innerHTML =  this.responseText;
		  }
	  }

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter08intro", true);
xmlhttp.send();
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
