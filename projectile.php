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
    <title>Projectile Motion</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probprojectiles.js"></script>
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
		<p>Chapter 3: Projectile Motion</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1>Chapter 3: Projectile Motion</h1>
        <h2>Objectives</h2>
                <ul>
                    <li>Break velocity vectors into horizontal and vertical components</li>
                    <li>Combine horizontal and vertical components of velocity into a resultant velocity</li>
                    <li>Derive projectile motion equations</li>
                    <li>Solve for flight time, maximum height, and horizontal displacement based upon initial conditions</li>
                </ul>


                
                <h2>Introduction</h2>
        
				<div id="content01"></div>
				
                <h2>Vertical Motion</h2>
                <p>For now, let's ingore the effect of air resistance and just consider vertical motion. Suppose a coconut falls from a coconut tree (<span class="Examples">Example 2</span>).</p>
                    <br />
                    <br />

<object id="EdgeID1" name="EdgeID1" type="text/html" width="560" height="500" data="edge/coconut.html"></object>


                    <p>Ignoring the effect of air resistance for now, the only force for us to consider is gravity. Knowing that gravity accelerates objects at -9.8 m/s/s, it becomes very easy to predict where the projectile is and how fast it is moving at any point in time. Vertical position of a projectile is determined using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/proj vert.gif" /></span></a></span>. After entering the initial conditions into the equation, the vertical position can be predicted by entering a time.</p>
                    <h2>Horizontal Motion</h2>
                    <p>If the coconut in example 2 were thrown sideways from someone in the tree, it would continue vertically just like <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/proj vert.gif" /></span></a></span> predicts. Next, a horizontal equation can now be used that does not depend upon what is occuring vertically and vice versa <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/proj hd.gif" /></span></a></span>. Since, gravity only works vertically, there is not acceleration component in the horizontal direction.</p>
                    <h2>Characteristics of Projectiles</h2>
                    <p>Since the vertical and horizontal components are separate from each other, one can input any point in time during the flight and know the object's location. By solving these equations for certain points in time, we can learn the flight time, horizontal displacement, and maximum height.</p>
                    <ul>
                        <li><strong>Flight Time (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="" src="images/flighttime long.gif" /></span></a></span> &amp; <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/proj ftshort.gif" /></span></a></span>):</strong> The object will have a height of zero when the flight ends. Therefore, a flight time equation can be derived in the following way.
                            <table>
                                <tr>
                                    <td width="251">
									<div class="mathjax">
				\begin{flalign*}
									& Y = Y_{0} + v_{i}t + \frac{1}{2}gt^{2} & \\
									& FT = \frac{-v_y - \sqrt{v_y^{2} - 2gY_0}}{g} &
									\end{flalign*}
</div>
                                    </td>
                                    <td valign="Top">By inputting &quot;0&quot; for the predicted vertical position <i>&quot;Y&quot;</i>, we can use the quadratic formula to determine the times at which vertical position would be equal to &quot;0&quot;. The quadratic equation provides two answers (remember the positive and negative symbols before the square root). The negative symbol will be the one that gives the landing time of the projectile.</td>
                                </tr>
                            </table>
                            <table>
                                <tr>
                                    <hr>
                                    <td width="251">
									<div class="mathjax">
				\begin{flalign*}
									& FT = \frac{-v_y - \sqrt{v_y^{2} - 2gY_0}}{g} & \\
									& FT = \frac{-v_y - \sqrt{v_y^{2}}}{g} & \\
									& FT = \frac{-v_y - v_y}{g} & \\
									& FT = \frac{-2v_y}{g} & \\
									\end{flalign*}
</div>										
                                    </td>
                                    <td valign="Top">When the initial height is zero, the flight time formula reduces to a fairly short equation shown to the left.</td>
                                </tr>
                            </table>
                        </li>

                        <li><strong>Horizontal Displacement:</strong> After finding the flight time, horizontal displacement can be calculated by entering that flight time into <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/proj hd.gif" /></span>
                            </a>
                            </span>.</li>
                        <p>&nbsp;</p>

                        <li><strong>Maximum Height:</strong> Maximum height occurs when a projectile is halfway through the flight time from take-off until it returns to the height it left from. By entering half of the flight time equation (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="" src="images/flighttime long.gif" /></span>
                            </a>
                            </span>) into the predicted position equation (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/proj vert.gif" /></span>
                            </a>
                            </span>), we can obtain the maximum height.</li>
                    </ul>

                    <table>
                        <tr>
                            <td width="251">
								
								
									<div class="mathjax">
				\begin{flalign*}
									& \frac{1}{2}FT = \frac{v_y}{-g} & \\
									& Y = Y_0 + v_y(\frac{v_y}{-g}) + \frac{1}{2}g(\frac{v_y}{-g})^{2} & \\
									& Y = Y_0 + \frac{-v_y^{2}}{g}+ \frac{1}{2}(\frac{v_y^{2}}{g}) = Y_0 - \frac{v_y^{2}}{2g} & \\
									\end{flalign*}
</div>
								
								
                            </td>
                            <td width="242" valign="Top">This derivation shows how maximum height can be calculated (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 5<span><img alt="" src="images/proj maxheight.gif" /></span>
                                </a>
                                </span>).</td>
                        </tr>
                    </table>

                    <h2>Application (<span class="App">Mechanics of Motion App - See how initial conditions and wind affect projectile motion</span>)</h2>

                    <p>When air resistance is negligible, we can determine where a projectile will go using the three factors we learned in this section (projection velocity, angle, and height). So, which is the most influential on increasing horizontal displacement? Consider the following shot put motion simulator: </p>

                   <object id="EdgeID2" name="EdgeID2" type="text/html" width="570" height="650" data="edge/projectiles.html"></object>


                    <p>To use this projectile motion simulator, enter values into the white text boxes, then click &quot;Launch&quot;.</p>
                    <p>Try some different possibilities for angle, height, and velocity. Changing height and angle by a small amount has only a small effect on the horizontal displacement. However, when changing velocity by small amounts leads to fairly large increases in horizontal displacement. The greater horizontal displacements due to increasing velocity occure since increasing velocity leads to a greater flight time and greater horizontal velocity. So, in training someone to throw an object a long distance, the focus should be on conditioning and positioning the body to increase release velocity more than refining the angle and height of release (<span class="Examples">Videos 1 &amp; 2</span>).</p>

<div class="iframe-container">
                    <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067097558001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
</div><br />
				
	<div class="iframe-container">
                    <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067118288001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
				</div>
                    <br />
                    <strong>Videos 1 &amp; 2:</strong> Calculating projectile characteristics and how release parameters affect performance in the shot put.
                    <p>&nbsp;</p>

                    <h2>Conclusion</h2>
                    <p>When air resistance is negligible, projectile motion equations can be used to determine optimal angles, heights, and how differing velocities will affect the distance and maximum height of a projectile. However, when air resistance becomes more meaningful, there are many complex issues to deal with. These will be considered in the chapter on fluid mechanics.</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

			<h2>Equations</h2>
			<div class="mathjax">
				\begin{flalign*}
			& Y = Y_{0} + v_{i}t + \frac{1}{2}gt^{2} &
			\end{flalign*}
</div>
			<h5>Equation 1: Predicting vertical position. Y = Predicted vertical position. Y<sub>0</sub> = Initial vertical position. v<sub>y</sub> = Initial vertical velocity. g = Acceleration due to gravity (make sure you put a negative value here ex: -9.8m/s/s). t = Time of the predicted position.</h5>
			<p>&nbsp;</p>
			<div class="mathjax">
				\begin{flalign*}
			& HD = (FT)(v_h) &
			\end{flalign*}
</div>
			<h5>Equation 2: Predicting horizontal position.</h5>
			<p>&nbsp;</p>
			<div class="mathjax">
				\begin{flalign*}
			& FT = \frac{-v_y - \sqrt{v_y^{2} - 2gY_0}}{g} &
			\end{flalign*}
</div>
			<h5>Equation 3: Flight time using the quadratic equation. Y<sub>0</sub> = Initial height. All other variables are listed in Equation 1.</h5>
			<p>&nbsp;</p>
			<div class="mathjax">
				\begin{flalign*}
			& FT = \frac{-2v_y}{g} &
			\end{flalign*}
</div>
			<h5>Equation 4:A simplified position equation that is used when initial and final heights are equal.</h5>
			<p>&nbsp;</p>
			<div class="mathjax">
				\begin{flalign*}
			& MH = Y_0 - \frac{v_y^{2}}{2g} &
			\end{flalign*}
</div>
			<h5>Equation 5: Maximum height of a projectile.</h5>
				
   <p>&nbsp;</p>
   <p>&nbsp;</p>
   
                <h2>Practice</h2>
                <!--Problem 1-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">A shot put is released with a velocity of
                            <input class="inputBox" id="txt_Vel" type="text" value="12.5" /> m/s at an angle of
                            <input class="inputBox" id="txt_Angle" type="text" value="39" /> deg. What will the horizontal and vertical components be?</div>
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
                                        <div class="problemText">Horizontal (m/s):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer1" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Vertical (m/s):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer2" type="text" />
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
                                <p>Sine and cosine functions will help with this problem. Make sure your calculator is set to degrees mode since you are entering a degree value.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 2-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">A shot put is released with a velocity of
                            <input class="inputBox" id="txt_Vel2" type="text" value="12.5" /> m/s at an angle of
                            <input class="inputBox" id="txt_Angle2" type="text" value="39" /> deg and a height of
                            <input class="inputBox" id="txt_Height" type="text" value="2.2" />m. How high will it get? How long will it be in the air? What will be the horizontal displacement?</div>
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
                                        <div class="problemText">Maximum Height (m):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer3" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Flight Time (s):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer4" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 3-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Horizontal Displacement (m):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer5" type="text" />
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
                                <p>After calculating the horizontal and vertical components correctly (like in the previous problem), you should be able to enter those numbers into the other equations listed above. Make sure you use the longer flight time equation that accounts for the initial height.</p>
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
    <script type="text/javascript" src="js/quizprojmotion.js"></script>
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
			console.log(this.responseText);
		  }
	  }

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter03intro", true);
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