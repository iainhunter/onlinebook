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
    <title>Work, Energy, &amp; Power</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probworkenergy.js"></script>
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
		<p>Chapter 5: Work, Energy, &amp; Power</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1> Chapter 5: Mechanical Work, Energy, &amp; Power</h1>
        <h2>Objectives</h2>
    <ul>
      <li>Define mechanical work, kinetic energy, gravitational energy,  strain energy, and power</li>
      <li>Define the difference between positive and negative work</li>
      <li>Determine when mechanical energy is conserved</li>
      <li>Demonstrate the connection between work and energy</li>
    </ul>

    
		
		<h2>Introduction</h2>
    
		<div id="content01"></div>
		
    <p><span class="Definitions">Mechanical work</span> is a scalar quantity that can be considered in two ways. Mechanical  work relates to the ability of a force to (1) act through a given displacement,  and (2) transfer mechanical energy. </p>
    <h2>The Ability of a Force to Act through a Given  Displacement</h2>
<p> This concept is related to <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/work.gif" /></span></a></span>.  This equation indicates that mechanical work equals the product of average force and displacement. In this context, average force is the average of all  force that is exerted throughout the considered displacement. For example, if you wish to bench  press 100 pounds (~445 N) you must first lower the weighted bar to your chest; assume  that this lowering motion involves a vertical displacement of -0.3 m (the sign  is negative because the motion is in the downward direction). During the  motion, your muscles are producing an average force that will be equal to the  weight of the bar (445 N), in the positive direction (the sign is positve because the force on the bar is upwards). Keep in mind that as you  initially begin to lower the bar, the muscle force will be less than 445 N,  however, as you near your chest, a muscle force that is greater than 445 N will  be required to slow the descending bar, so that you don’t hurt yourself.  Throughout the entire descent of the bar, the average muscle force will be  equal, but opposite, to the weight of the bar (445 N). If you know that an  average force of 445 N was applied to the bar throughout the displacement of  -0.3 m, you can use <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="A person completing a bench press showing work performed on a bar." src="images/work.gif" /></span></a></span> to calculate the mechanical work that your body performed on the bar. </p>
<p><img src="images/bench nick.jpg" width="315" height="auto" style="max-width: 100%" align="Left" hspace="10" alt=""/>Notice that the units for mechanical work are Newtons × meters (Nm); however,  because we will later use Nm to consider another mechanical variable (torque),  when discussing mechanical work, we will abbreviate the Nm as a Joules  (J). The matching unit in the English system is the kilocalorie. On kilcalorie is equal to 4.19 J.</p>
<p>Now, let’s return to the bench press. You just performed -133.5 J of work on  the bar. Much of this work was facilitated by eccentric activity of your pectoralis  major muscle fibers (the muscles fibers were lengthening). Generally, negative  mechanical work is associated with eccentric muscle actions. </p>
    <p>If  you have lowered the bar 30 cm, you will next likely want to raise the bar 30  cm, so that you can perform more repetitions or simply get off of the bench. To  raise the bar, you must apply an average upwards force of 445 N to the bar throughout an upwards displacement of 0.3 m (more than 445 N at the beginning of the motion  and less than 445 N at the end of the motion). Using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/work.gif" /></span></a></span> again, you can calculate  the mechanical work that your muscles performed on the bar while raising the  bar.  This time the work will be positive since the force and displacement are both in the same direction. Much of this work is done by the concentric activity of your pectoralis major muscle fibers (the pectoralis  major muscle fibers were shortening). Generally, positive mechanical work is associated with concentric muscle action. In summary, from the beginning to end of the repetition, zero mechanical work was done (negative in one direction and positive in the other) (<span class="Examples">Video 1</span>). Try telling  your pectoralis muscle fibers that they have done no work!</p>

<div class="iframe-container">
<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067094947001" 
allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
		</div>
<br />

<strong>Video 1:</strong> Positive and negative work in baseball.
<p>&nbsp;</p>


    <p>There  is also a graphical way to consider mechanical work. Related to the aforementioned  bench press, remember that during the raising part of the repetition, the  average force applied to the bar was 445 N. That force was performed through a  displacement of 0.3 m. These facts are shown on the Force × Displacement curve  seen here. The mechanical work that was performed on the bar is equal to the  area under the Force × Displacement curve.</p>
    <p>Second,  mechanical work is the ability of a force to transfer energy. This is described  in the work-energy relationship. This relationship is described in <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/workenergy.gif" /></span></a></span>.  According to <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/workenergy.gif" /></span></a></span>, mechanical work is equal to the change in total  energy; in this context, total energy can be thought of as the sum of kinetic,  potential gravitational, and potential strain energy (<span class="Examples">Video 2</span>).</p>
    
		<div class="iframe-container">
    <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067100303001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
		</div>
<br />

<strong>Video 2:</strong> Work and energy in the pole vault.
<p>&nbsp;</p>


    <p>In  order to more fully appreciate the work-energy relationship, and the role that  mechanical work plays in transferring energy, we should first define mechanical  energy. Mechanical energy can be defined as the ability to perform mechanical  work. It is a scalar quantity that is, like mechanical work, measured in J. In  this biomechanics context, we will discuss three forms of mechanical energy:  (1) <span class="Definitions">kinetic energy</span> (KE), (2) <span class="Definitions">gravitational potential energy</span> (GE), and (3)  <span class="Definitions">strain potential energy</span> (SE). Kinetic energy is the ability to perform  mechanical work, related to motion. Kinetic energy can be defined using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="" src="images/ke.gif" /></span></a></span>.  Potential gravitational energy is the ability to perform mechanical work, related  to vertical position, and can be defined using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/gpe.gif" /></span></a></span>.  Potential strain energy is the ability to perform mechanical work, related to deformation,  and can be defined using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 5<span><img alt="" src="images/se.gif" /></span></a></span>.</p>
    <p>Let’s  return to our bench press example. At the beginning of the repetition, we can accurately  assume that the bar had no kinetic energy. This is because the velocity of the  bar was zero; i.e., the bar was not moving. We can also assume that the bar had  no potential strain energy, as the bar was not deformed. The bar did, however,  have some potential gravitational energy because the bar was positioned above the  floor. Assuming that the bar was positioned 1.5 m above the floor, and using  <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/gpe.gif" /></span></a></span>, we can calculate that the bar had approximately 669.5 J of  potential gravitational energy.  Now, recall how much mechanical work was performed on the bar while the bar was  lowered to the chest (-133.5 J). According to work-energy relationship and  <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/workenergy.gif" /></span></a></span>, the mechanical energy for the bar must have been reduced by 133.5  J. Subtracting 133.5 J from 669.5 J informs us that the bar must now have  approximately 536 J of energy. This 536 J of energy is in the form of  gravitational potential energy, as the bar is not moving or deformed. This new  magnitude of energy (~536 J) fits with the idea that the bar was lowered 0.3 m  and is now positioned at a height of 1.2 m. Using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="" src="images/gpe.gif" /></span></a></span> again, we can confirm  our estimate that the bar now has 535.6 J of gravitational potential energy.</p>
    <p>When there are no external forces other than what are called conservative forces (gravity, elastic energy, electrical energy, and magnetic energy) the magnitude of  total mechanical energy (i.e., the sum of kinetic, potential gravitational, and  potential strain energy) does not change.  There are other times when total mechanical energy is conserved. This can occur when the resultant force is zero and there is no change in height. For example, a hot air balloon traveling horizontally at a constant velocity while maintaining altitude would have a conserved mechanical energy. However, a resultant force of zero does not mean mechanical energy will be conserved. For example, when an elevator is moving upwards with a constant velocity, the resultant force is zero, but the gravitational energy is increasing. A basketball player  who is performing a maximal vertical jump is a good example of conservation of mechanical energy. In preparation for the jump, before the  player leaves the ground, the player must apply a force to the ground. In  response to this force, the ground will apply a reaction force to his feet.  This ground reaction force will likely cause the whole-body center of mass to  increase in vertical position (ΔGE) and vertical velocity (ΔKE). In other  words, the ground reaction force will perform mechanical work on the whole-body  center of mass and increase mechanical energy. The increase in mechanical  energy will equal the product of (1) average vertical ground reaction force and  (2) vertical displacement for which the vertical ground reaction force acted  throughout. As soon as the player leaves the ground, however, gravity will be  the only external force that is acting on the player’s center of mass, and  mechanical energy will be conserved until the player again contacts the ground.  Between take-off (immediately after the player leaves the ground) and the apex  of the jump, gravitational potential energy will increase (corresponding to an  increase in vertical position) and kinetic energy will decrease (corresponding  to a decrease in vertical velocity). Total mechanical energy, however, will not  change between take-off and the apex of the jump, as gravity is the only active  external force at that time. Between the apex of the jump and initial ground  contact, gravitational potential energy will decrease as the player approaches  the ground while kinetic energy will increase. When the player contacts the  ground, the ground reaction force will again perform mechanical work on the  player’s center of mass; consequently, mechanical energy for the basketball  player will again be altered as a result of the mechanical work performed on  the whole-body center of mass by the ground reaction force.</p>
    <p><a href="bench.html" class="LNKCrosslink">Another bench press example</a></p>
    
    



    <p>Lastly,  mechanical <span class="Definitions">power</span> (P) is the rate at which mechanical work is performed and can  be described using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 6<span><img alt="" src="images/power.gif" /></span></a></span>.  Mechanical power is an important characteristic of human motion, as it  describes an individual’s ability to perform mechanical work in a given duration.  Remember that (1) work is the product of force and displacement, and (2)  displacement divided by a change in time equals velocity, which allows us to derive power based upon work and time or force and velocity. Mechanical power is rather  important for success in many athletic and exercise contexts. For example, most  American Football linebackers are able to perform the mechanical work that is  required to move their whole-body center of mass to a position on the field  that will allow them to tackle the running back. However, only the linebackers  that can perform this mechanical work in the smallest duration of time will  increase their chances to successfully tackle the running back. Practically  speaking, it is important to be able to produce high magnitude forces quickly.</p>
<p>In  summary, mechanical work relates to the ability of a force to act through a  displacement and transfer mechanical energy. Mechanical energy is the ability  to perform mechanical work. Within this context we introduced three different  forms of mechanical energy: (1) kinetic energy (related to motion), (2)  potential gravitational energy (related to vertical position), and (3)  potential strain energy (related to deformation). If gravity is the only  external force that is acting on an object, mechanical energy is conserved.  Mechanical power is the rate for which mechanical work is performed and can  also be thought of as the produce of force and velocity.</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>


            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                <h2>Equations</h2>
    <p>
				<div class="mathjax">
				\begin{flalign*}
			&\large U = Fd &
			\end{flalign*}
</div>
				</p>
    <h5>Equation 1: Work (U) equals force (F) multiplied by the displacement in the direction of the force (d).</h5>
    <p>&nbsp;</p>
    <p>
	<div class="mathjax">
				\begin{flalign*}
			& U = \Delta GPE + \Delta KE + \Delta SE &
			\end{flalign*}
</div>
	</p>
    <h5>Equation 2: Work equals the change in energy.</h5>
    <p>&nbsp;</p>
    <p>
	<div class="mathjax">
				\begin{flalign*}
			&\large KE = 0.5mv^{2} &
			\end{flalign*}
</div>
	</p>
    <h5>Equation 3: Kinetic energy (KE) is one half multiplied by mass (m) multiplied by the velocity (v)squared.</h5>
    <p>&nbsp;</p>
    <p>
	<div class="mathjax">
				\begin{flalign*}
			&\large GPE = -mgh &
			\end{flalign*}
</div>
	</p>
    <h5>Equation 4: Gravitational potential energy (GPE) equals mass (m) multiplied by the acceleration due to gravity (g) multiplied by height (h). The negative in front of the mass is to account for the negative direction of the gravitational acceleration.</h5>
    <p>&nbsp;</p>
    <p>
<div class="mathjax">
				\begin{flalign*}
			&\large SE = 0.5k\Delta x^{2} &
			\end{flalign*}
</div>
</p>
    <h5>Equation 5: Strain energy (SE) is one half of the stiffness (k) multiplied by the change in length (&Delta;x) squared.</h5>
    <p>&nbsp;</p>
    <p>&nbsp;</p>
<h2>Practice</h2>

<!--Problem 1-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">A <input class="inputBox" id="txt_Weight" type="text" value="108" /> lb person does a pullup.  On the way up, how much work does he do if he goes through a vertical displacement of <input class="inputBox" id="txt_Disp" type="text" value="43" /> cm?  How much work does he do on the way down?</div>
<br />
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
            <div class="problemText">Work on Way Up (J):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer1" type="text" /></td>
        </tr>
        <!--Answer 2-->
        <tr>
            <td align="right">
            <div class="problemText">Work on Way Down (J):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer2" type="text" /></td>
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
<p>Considering the upwards direction to be positive, the force is upwards and the displacement is upwards.  So, the work done should be positive on the way up.</p>
</div>
</div>
</div>
</div>
<br />
<!--Problem 2-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">A <input class="inputBox" id="txt_Weight2" type="text" value="131" /> lb gymnast performs a giant swing. At one point, he is <input class="inputBox" id="txt_Height2" type="text" value="4.8" /> m above the ground moving <input class="inputBox" id="txt_Vel2" type="text" value="4.2" /> m/s.  His body is stretched <input class="inputBox" id="txt_Stretch" type="text" value="15" /> cm with an average stiffness of <input class="inputBox" id="txt_Stiffness" type="text" value="34" /> kN/m.  What is the total mechanical energy at this point?</div>
<br />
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
            <div class="problemText">GPE (J):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer3" type="text" /></td>
        </tr>
        <!--Answer 2-->
        <tr>
            <td align="right">
            <div class="problemText">KE (J):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer4" type="text" /></td>
        </tr>
        <!--Answer 3-->
        <tr>
            <td align="right">
            <div class="problemText">SE (J):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer5" type="text" /></td>
        </tr>
        <!--Answer 4-->
        <tr>
            <td align="right">
            <div class="problemText">Total Energy (J):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer6" type="text" /></td>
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
<p>Make sure when you calculate each type of energy that you convert everything into the SI unit system.</p>
</div>
</div>
</div>
</div>
<br />
<!--Problem 3-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">Someone performs a standing vertical jump starting from a squatted position.  If an average vertical force of <input class="inputBox" id="txt_Force" type="text" value="350" /> is applied for <input class="inputBox" id="txt_Time" type="text" value="0.4" /> s while he goes through a displacement of <input class="inputBox" id="txt_Disp2" type="text" value="0.6" /> m, what is the average power during this push off the ground?</div>
<br />
<table border="0">
    <tbody>
        <tr>
            <td><!--Solve Button-->
            <button id="btn_Solve3">Show Answer</button></td>
            <!--New Problem Button-->
            <td><button id="btn_NewProblem3">New Problem</button></td>
        </tr>
    </tbody>
</table>
<table border="0">
    <!--Answer 7-->
    <tbody>
        <tr>
            <td align="right">
            <div class="problemText">Power (W):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer7" type="text" /></td>
        </tr>
        <tr>
            <td colspan="2"><input class="answerBox" id="txt_Solved3" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" /></td>
        </tr>
    </tbody>
</table>
<br />
<div class="inf" id="inf3"> Extra help </div>
<br />
<br />
<div class="article">
<div class="panel" id="panel3">
<p>Use the power equals the product of work and energy formula.</p>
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
    <script type="text/javascript" src="js/quizworkenergy.js"></script>
    <script>w3.includeHTML();</script>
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter05intro", true);
xmlhttp.send();
</script>

</body>

</html>