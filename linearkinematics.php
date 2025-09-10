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
    <title>Linear Kinematics</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/problinearkinematics.js"></script>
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
		<p>Chapter 2: Linear Kinematics</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1> Chapter 2: Linear Kinematics</h1>
        <h2>Objectives</h2>
                <ul>
                    <li>Define kinematics, distance, displacement, speed, velocity, acceleration</li>
                    <li>Demonstrate examples of rectilinear, curvilinear, angular, and general motion</li>
                </ul>
                
	
		<p>&nbsp;</p>
		<h2>Introduction</h2>
    
		<div id="content01"></div>
		
		<p>Linear Kinematics is the description of motion. The first part of this is describing position. A complete description of position includes three dimensions of location and three dimensions of orientation (Video 1). </p>
		
 		<table>
			<tr><td width="500">
		<video style=":not(video)" width="320" height="240" controls>
  <source src="movies/kneereference.mp4" type="video/mp4">
  <source src="movies/kneereference.webm" type="video/webm">
Your browser does not support the video tag.
</video><br>
Video 1: Three references for position and three references for orientation are required for a complete description of where an object is in space.
				</td></tr></table>
		<p>&nbsp;</p><h2>Types of Motion</h2>
                <p>Motion can be described as translation or angular. The blue block in the following animations shows each type.</p>
                <object type="text/html" width="520" height="300" data="edge/motion.html"></object>
                
                <p><span class="Definitions">Rectilinear translation</span>: Motion in a straight line with no change in orientation.</p>
                <p><span class="Definitions">Curvilinear translation</span>: Motion along a curved path with no change in orientation.</p>
                <p><span class="Definitions">Angular motion</span>: Rotation of all points on an object around an axis.</p>
                <p><span class="Definitions">General Motion</span>: Any combination of at least two of the above types of motion.</p>

                		
		<p>&nbsp;</p><h2>Distance and Displacement</h2>
                <p><img src="images/distance.gif" width="217" align="right" height="height" style="max-width: 100%" alt="Football field showing distance, displacement, and yards gained"/>When a football player receives a punt, they will often run in a curved path (<span class="Figures">Figure 1</span>). How far the receiver travels along this curve represents the <span class="Definitions">distance</span>. The straight-line from where the run began until where it finished represents the <span class="Definitions">displacement</span>. The component of displacement in the downfield direction is the yards gained.</p>
                <p>Running a marathon is an example where distance is a useful measure. The distance is always 26 miles 385 yards no matter what the displacement is. However, a 50-m swimmer would need to complete 50 meters of displacement even if he does not go in exactly a straight line. There are times when we are only concerned with some component of displacement like the downfield displacement in the above football example.</p>
                <p>Displacement is a vector quantity, meaning it also provides direction information. In Figure 1, the displacement is some number of yards at an angle of 24 degrees relative to the sideline.</p>

                		
		<p>&nbsp;</p><h2>Speed and Velocity</h2>
                <p>Paula Radcliffe set the women's marathon world record in 2003 at the London Marathon. Her time was 2:15:25. This is a speed of 5.19 m/s (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="Speed = distance over change in time" src="images/speed.gif" /></span>
                    </a>
                    </span>) and a pace of 5:10 min/mi. Speed is based upon distance. The calculation is as follows:</p>
    <div class="mathjax">           
\begin{align*}
&2\text{hr} \times \left(\frac{3600\text{s}}{1\text{hr}}\right) + 15\text{min} \times \left(\frac{60\text{s}}{1\text{min}}\right) + 15 = 8125\text{s} \\
\\[1pt]
&26\text{mi} \times \left(\frac{1609.3\text{m}}{1\text{mi}}\right) + 385\text{yd} \times \left(\frac{0.914\text{m}}{1\text{yd}}\right) = 42,195\text{m} \\
\\[1pt]
&\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{42,195\text{m}}{8125\text{s}} = 5.19 \, \text{m/s} \\
\\[1pt]
&\text{pace} = \frac{\text{min}}{\text{mi}} = \frac{135.42\text{min}}{26.2\text{mi}} = 5.16 \, \text{min/mi} \\
\\[1pt]
&0.16\text{min} \times \left(\frac{60\text{s}}{1\text{min}}\right) = 10\text{s} \\
\\[1pt]
&\text{pace} = \text{5:10} \frac{\text{min}}{\text{mi}}
\end{align*}
</div> 

		
                </p>
                <p>Velocity is based upon displacement rather than distance (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="velocity = displacement over change in time" src="images/velocity.gif" /></span>
                    </a>
                    </span>). The displacement from the start to finish of the London Marathon is only 6.3 miles. This information is not at all helpful in determining running <span class="Definitions">speed</span> or pace for a marathon. However, since <span class="Definitions">velocity</span> is based upon displacement, we also gain information about direction.</p>
                <p>When a shot put is thrown, knowing the release velocity, including the direction the shot is traveling when it leaves the hand, allows us to figure out how long the shot will be in the air, how high it will get, and how far it will travel. These numbers could not be determined using speed. We will learn the calculations for this in the projectile motion chapter.</p>
                		
		<p>&nbsp;</p><h2>Acceleration</h2>
                <p>When an object is speeding up, slowing down, or changing direction, it is accelerating. <span class="Definitions">Acceleration</span> is calculated using velocity (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="acceleration = change in velocity over change in time" src="images/accel.gif" /></span>
                    </a>
                    </span>). Acceleration can occur between components of velocity or in positive or negative directions (<span class="Examples">Example 2</span>).</p>

                <object id="EdgeID2" name="EdgeID2" type="text/html" width="450" height="102" data="edge/velacc.html"></object>

                <p><strong>Example 2</strong>: For this example, click on the label of the combination of positive and negative velocities and accelerations to see the motion.</p>
                <p>&nbsp;</p>
                <p>With a knowledge of displacement, velocity, and acceleration, the <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/eq displacement.gif" /></span>
                    </a>
                    </span> can be derived using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equations 2<span><img alt="" src="images/velocity.gif" /></span>
                    </a>
                    </span> and <span class="Figures"><a class="eqthumbnail" href="#thumb">3<span><img alt="" src="images/accel.gif" /></span>
                    </a>
                    </span>. <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/eq displacement.gif" /></span>
                    </a>
                    </span> gives a predicted displacement based upon an initial velocity and constant acceleration.</p>
                <p>When an object is moving around a curve, there will always be acceleration even if the speed is constant. Since acceleration is based upon velocity rather than speed, when the direction is changing, acceleration is occurring. This acceleration is directed towards the axis of rotation (<span class="Examples">Example 3</span>).</p>
                
                <object id="EdgeID3" name="EdgeID3" type="text/html" width="340" height="330" data="edge/rotationacc.html"></object>

                <p><strong>Example 3</strong>: Acceleration around a curve. Since the direction is changing, acceleration is occuring even if speed is maintained.</p>
                <h2>&nbsp;</h2>
                <h2>Connection between position, velocity, and acceleration</h2>
                <p>The slope of a position versus time graph equals velocity. The slope of velocity versus time equals acceleration. This knowledge allows for a quick view of the magnitudes of velocity and acceleration increases and decreases (<span class="Examples">Video 2</span>).</p>
                <p>&nbsp;</p>

    <div class="iframe-container">
                <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067100723001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
</div>




                <br />
                <span class="chapterCaption"><strong>Video 2</strong>: Creative methods used in timing races and how slopes of position versus time and velocity versus time can be used to understand velocity and acceleration.</span>
                <p>&nbsp;</p>
                <h2>Conclusion</h2>
                <p>Understanding how to describe motion and how position, velocity, and acceleration are all connected allows you to determine various characteristics of projectile motion (the next chapter). You will also be able to see how forces are connected to changing these motions.</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>

                <!-- end #mainContent -->



            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                <h2>Equations</h2>
				<div class="mathjax">
				\begin{flalign*}
				&\large  s = \frac{dist}{\Delta t} &
				\end{flalign*}
</div>
                <h5>Equation 1: Speed (m/s) is based upon distance (m) divided by time (s).</h5>
                <p>&nbsp;</p>
                <div class="mathjax">
				\begin{flalign*}
				&\large  v = \frac{disp}{\Delta t} &
				\end{flalign*}
</div>
                <h5>Equation 2: Velocity (m/s) is based upon displacement (m) divided by time (s).</h5>
				<p>&nbsp;</p>
				<div class="mathjax">
				\begin{flalign*}
				&\large  a = \frac{\Delta v}{\Delta t} &
				\end{flalign*}
</div>
                <h5>Equation 3: Acceleration is based upon change in velocity (m/s) and time (s).</h5>
                <p>&nbsp;</p>
				<div class="mathjax">
				\begin{flalign*}
				&\large d = v_{i}t + \frac{1}{2}at^{2} &
				\end{flalign*}
</div>
      			<h5>Equation 4: Displacement (m) predicted for a time (s) by an initial velocity (m/s) and a constant acceleration (m/s<sup>2</sup>).</h5>
    			<p>&nbsp;</p>
                <p>&nbsp;</p>
                
                <h2>Related Topics</h2>
                <h5>Unit conversion</h5>
                <h5>Throughout this course, you will be required to convert many quantities into   <em><span lang="fr" xml:lang="fr">le Système international d'unités</span></em> (SI unit system).</h5>
                <h5><a href="units.html" class="list-unstyled"><strong>CLICK HERE</strong></a> for a discussion on what units to use and how to perform correct conversions.</h5>
                <h2>Practice</h2>
                <!--Problem 1-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">A football player runs along a curved path for
                            <input class="inputBox" id="txt_Dist" type="text" value="20" />yd. The straight line from the start to finish of the run is
                            <input class="inputBox" id="txt_Disp" type="text" value="10" />yd at an angle of
                            <input class="inputBox" id="txt_Yards" type="text" value="30" />deg to the sideline. &nbsp;What is the distance, displacement, and yards gained (downfield component)?</div>
                        <br />
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve1">Show Answer</button>
                                    </td>
                                    <!--New Problem Button-->
                                    <td>
                                        <button id="btn_NewProblem1">New Problem</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table border="0">
                            <!--Answer 1-->
                            <tbody>
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Distance
                                            <br />(yd):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer1" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Displacement
                                            <br />(yd):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer2" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 3-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Yards Gained (yd):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer3" type="text" />
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <input class="answerBox" id="txt_Solved1" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <br />
                        <div class="inf" id="inf1"> Extra help </div>
                        <br />
                        <br />
                        <div class="article">
                            <div class="panel" id="panel1">
                                <p>Distance is the total movement along a path of any direction. Displacement is the straight-line distance from start to finish.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 2-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">A pinewood derby car starts down a constant slope with a constant acceleration of&nbsp;
                            <input class="inputBox" id="txt_Accel" type="text" value="2.5" />&nbsp;m/s<sup>2</sup>. What will be its displacement after&nbsp;
                            <input class="inputBox" id="txt_Time" type="text" value="1.2" />&nbsp;s?</div>
                        <br />
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve2">Show Answer</button>
                                    </td>
                                    <!--New Problem Button-->
                                    <td>
                                        <button id="btn_NewProblem2">New Problem</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table border="0">
                            <!--Answer 1-->
                            <tbody>
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Displacement (m): </div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer4" type="text" />
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <input class="answerBox" id="txt_Solved2" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <br />
                        <div class="inf" id="inf2"> Extra help </div>
                        <br />
                        <br />
                        <div class="article">
                            <div class="panel" id="panel2">
                                <p>Equation 4 from this chapter &nbsp;using an initial velocity of zero will provide the answer.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 3-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">Usain Bolt runs
                            <input class="inputBox" id="txt_200Time" type="text" value="19.19" />&nbsp;s for 200m. &nbsp;What is his average speed for the race in m/s and miles per hour?</div>
                        <br />
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve3">Show Answer</button>
                                    </td>
                                    <!--New Problem Button-->
                                    <td>
                                        <button id="btn_NewProblem3">New Problem</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table border="0">
                            <!--Answer 1-->
                            <tbody>
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Speed (m/s): </div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer6" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Speed (mph):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer7" type="text" />
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <input class="answerBox" id="txt_Solved3" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <br />
                        <div class="inf" id="inf3"> Extra help </div>
                        <br />
                        <br />
                        <div class="article">
                            <div class="panel" id="panel3">
                                <p>Since the initial units are meters and seconds, the speed formula of distance over time will work for the first answer. &nbsp;If you need help with unit conversions to get the miles per hour answer, check the help on unit conversions (<a href="/onlinebook/UnitConversions.aspx"><font color="Yellow"><b>Click Here</b></font></a>)</p>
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
    <script type="text/javascript" src="js/quizlinearkinematics.js"></script>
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter02intro", true);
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