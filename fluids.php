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

    <title>Fluid Mechanics</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probfluids.js"></script>
	<script src="js/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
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
		<p>Chapter 10: Fluid Mechanics</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<p>&nbsp;</p><h2>Objectives</h2>
    <ul>
      <li>Define buoyancy</li>
      <li>Describe dynamic fluid forces (drag and lift) and the categories of drag force (surface and form)</li>
      <li>Describe why drafting is effective</li>
      <li>Define terminal velocity</li>
      <li>Explain how velocity and pressure differences generate Magnus Forces</li>
    </ul>

    <h1> Chapter 10: Fluid Mechanics</h1>
    
		<div id="content01"></div>
		
		
    <p>This chapter primarily focuses on the forces applied to an  object when at rest, or moving through a fluid. Fluids are substances that tend to flow, or easily and quickly deform.  Because liquids and gasses, unlike solids,  can change shape quickly and deform easily, they are classified as fluids.  In biomechanics, we are primarily concerned  with two fluids; water and air.  Water is  the fluid in which we move through during aquatic based activity, while air is  the fluid in which we move through during land based activity.  As both of these fluids can greatly influence  performance and thus influence success, an understanding of these fluid forces  is beneficial.</p>
    
		<p>&nbsp;</p><h2>Buoyant Force</h2>
		
	  <p>There are two types of fluid forces exerted on an object: a <span class="Definitions">buoyant force</span> which is a vertical force due to immersion in a fluid, and a  dynamic force which is due to relative motion in a fluid.  A buoyant force always acts upward on an  object, and, as discovered by Archimedes (287-212 B.C.), is equal to the weight  of the volume of fluid displaced by the object.   If the buoyant force exerted by the fluid is greater than or equal to  the weight of the object, that object will float.  If the buoyant force exerted by the fluid is  less than the weight of the object, that object will sink.  Specific gravity is one way to determine if  an object will float.  Specific gravity  is defined as the weight of an object divided by the weight of an equal volume  of water.  If the specific gravity is 1.0  or less, that object will float.  Another  way to determine the floatability of an object is density.  <span class="Definitions">Density</span> is the ratio of mass to volume (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="Density equals mass over volume" src="images/density.gif" /></span></a></span>). The density of water is approximately 1000 kg/m<sup>3</sup>.  If an object is less dense than water, that  object will float.  In the human body,  muscles and bones have densities greater than 1000 kg/m<sup>3</sup>, however, fat  has a density less than 1000 kg/m<sup>3</sup>.   Someone with low body fat may find it harder to float than someone with  a higher body fat content.  Breathing,  however, does contribute to the total body density, as the volume in the chest  cavity increases during inhalation and decreases during exhalation. </p>
      
		<p>&nbsp;</p><h2>Dynamic Force</h2>
      <p>As mentioned earlier, when an object moves within a fluid,  the forces acting on the object are termed dynamic forces.  The dynamic force is proportional to the  density of the fluid, the surface area of the object, and the square of the  relative velocity of the object with respect to the fluid.  With relative velocity being a squared value,  it is evident to see that its contribution is the most influential factor in  avoiding or creating dynamic fluid forces.   Relative velocity considers the velocity of the object with respect to  the velocity of the fluid.  Therefore,  relative velocity is the vector subtraction of the objects velocity from the  fluids velocity.  For example, if a biker  was peddling at 15 m/s into a 5 m/s headwind, the relative velocity would equal  -20 m/s (-15m/s + (-5m/s) = -20 m/s).  If  the biker was peddling at the same speed but with a 5 m/s tail wind, the  relative velocity would then equal -10 m/s (-15m/s + (5m/s) = -10 m/s).  Suppose this same biker got tired and slowed  down to 5 m/s with the same 5 m/s tail wind.   What would the relative velocity be equal to now?  The relative velocity would be - 5 m/s + 5 m/s  = 0 m/s. </p>
      <p>It is rare to have an exact head or tailwind. Usually there is a lateral component to the direction of the fluid past the object. In this case, the forces can be broken into components and determined individually. However, this gets to be very time consuming since the drag coefficient and area will be different from these different views.</p>
      
		<p>&nbsp;</p><h2>Drag Force</h2>
      <p>For practical purposes, dynamic fluid forces can be resolved  into two components: <span class="Definitions">drag force</span> and <span class="Definitions">lift force</span>.   Drag force, or drag, is the force that resists the motion of a body  through the fluid, and will tend to slow down the velocity of the object if it  is the only force acting on it. The drag  force (F<sub>D</sub>) is equal to one half the  product of the coefficient of drag (C<sub>D</sub>), the density of the fluid  (&rho;), the cross-sectional area  of the object perpendicular to the flow (A), and the squared relative  velocity of the object with respect to the fluid (v<sup>2</sup>) (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="Drag force equals 1/2 times the coefficient of drag times air density times frontal area times the square of velocity" src="images/drag.gif" /></span></a></span>).  The area (A) in drag force is taken from the frontal view in m<sup>2</sup>.</p>
      <p>Fluid pressure, temperature, and humidity are the three factors that determine fluid density. Fluid pressure accounts for the majority of the fluid density calcluation followed by temperature, then humidity. Air pressure varies with altitude, but also depends upon weather conditions. As elevation increases, air pressure generally decreases due to lower air pressure (Figure 1). Variations across typical temperatures on earth have a small effect on air dentsity. As temperature increases, air density decreases because less molecules fit when they are more rapidly moving (Figure 2). Humidity is a very small factor, but also has some effect. As humidity increases, air density decreases. This may be unexpected, but is due to the fact that water vapor has a lower density than air. Example 1 demonstrates how variations in these factors affect air density.</p>
    
		    <table width="500"><tr><td width="500"><img src="images/airtemp.png" width="500" height="height" style="max-width: 100%" align="Left" hspace="10" alt="As air molecules heat up, the move faster and spread out leading to lower pressure"/></td></tr>
      <tr>
        <td>Figure 1: Increased temperature leads to lower air density due to the faster moving molecules.</td></tr></table>
		
		<table width="546"><tr><td width="546"><img src="images/airpressure.jpg" width="546" height="height" style="max-width: 100%" align="Left" hspace="10" alt="Image showing increased elevation leading to lower air pressure"/></td></tr>
      <tr>
        <td>Figure 2: Increased leads to lower air pressure and lower air density.</td></tr></table>
		    <table>
    <tr>
		<td>
			<embed src="https://biomechanics.byu.edu/onlinebook/gravity.html" width="620" height="775">
		</td>
		</tr>
		<tr>
			<td><b>Example 1:</b> Search for a location on earth, click on the map to see the atmospheric conditions. Notice how pressure, temperature, and humidity all affect air density. Gravity also varies throughour the earth which adds to the affect the environment has on projectiles and other objects.</td></tr></table>
		
		
		<p>&nbsp;</p><h2>Form Drag</h2>
      <p>There are two components that make up the total drag force. These components are <span class="Definitions">form drag</span>, and <span class="Definitions">surface drag</span>. Form drag occurs when a fluid molecule first strikes an object, then bounces off the object to collide  with another fluid molecule. As the velocity of the object increases, the fluid molecules no longer follow the object with smooth parallel layers, but are chaotic and sporadic in their flow. This type of flow is defined as turbulent flow resulting in a high pressure on the front side of the object and low pressure behind the object. The magnitude of pressure difference is influenced by the factors in the drag force equation, as well as the surface texture of the object. The surface texture of the object dictates the amount of turbulent flow created. A rough surface will cause more turbulent flow than a smooth surface, even in low velocities. So, one way to decrease turbulent flow, and thus decrease form drag, is to &ldquo;streamline&rdquo; or gradually curve the surface of the object. This will help the fluid  molecules follow the shape of the object, minimizing forces, and thus decreasing turbulent flow. There are instances where a rough surface does decrease form drag, however. This occurs when a layer of turbulent flow  surrounds the entire object and moves with the object through the fluid. The remaining fluid then follows laminar flow which does not produce as much drag on the object. This paradox can be seen with the design of golf balls. The small dimples in golf  balls cause a layer of turbulent flow to surround the ball, decrease drag, and thus increasing distance.</p>
    
	  <p>&nbsp;</p><h2>Surface Drag</h2>
      <p>Surface drag is the second component of form drag.  This type of drag is also known as skin  friction or viscous drag.  Surface drag  occurs when a fluid molecule slides past the surface of an object.  The friction produced causes the fluid  molecule to decrease in speed.  This  molecule then slows down other fluid molecules opposite of the object. These  molecules in turn slow down the molecules next to them.  Surface drag is influence by the variables in  the drag force equation as well as the viscosity of the fluid and the surface  texture of the object.  For the most  part, athletes do not have any control over the viscosity of the fluid they  travel through, but they do have control over the surface texture.  An example of this can be seen in the type of  clothing worn by elite athletes.   Swimmers, cyclists, speed skaters, sprinters, and even skiers all wear  smooth, skin tight clothing to reduce surface drag.  This is because rougher surfaces create  larger friction forces between the fluid molecules and the object traveling  through them.  </p>
      
      <p>&nbsp;</p><h2>Drafting<img src="images/rohat.jpg" alt="Runners in a line drafting off of each other" width="209" height="274" align="Right" hspace="10"/></h2>
      <p>Cyclists, runners, and swimmers all take advantage of the effect of drafting (<span class="Figures">Figure 3</span>). When someone is running behind someone else, the air pressure and relative velocity are both decreased allowing the runner to use less energy to overcome the drag force. In distance running, about 6-12% of the energy cost of running is in overcoming air resistance.  This is a much more important factor in cycling since the relative velocity of the air is much higher. It is very rare in cycling to see an early breakaway reach the finish line first. However, in running this is quite common. This can be explained by the greater velocities in cycling that make drag forces much more meaningful (<span class="Examples">Video 1</span>).</p>
      
		    <div class="iframe-container">
            <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067100750001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
		</div>
<br />

<strong>Video 1:</strong> The benefits of drafting in cycling

<p>&nbsp;</p>



    <p>&nbsp;</p><h2>Terminal Velocity (<span class="App">Mechanics of Motion App - See how objects react as they approach terminal velocity</span>)</h2>
      <p>When the force of drag (along with any other frictional forces) equals the force of gravity, <span class="Definitions">terminal velocity</span> has been attained. Realizing the the force of gravity pulling down a slope is F<sub>s</sub> = -mg sin(&theta;) and the force of drag is F<sub>D</sub> = 0.5(C<sub>D</sub>)(A)(&rho;)v<sup>2</sup>, we can solve the following for v (terminal velocity) (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="Terminal velocity equals the square root of -2mg sin(&theta;) over the quantity of the coefficient of drag times air density times frontal surface area" src="images/terminal velocity.gif" /></span></a></span> &amp; <span class="Figures">Figure 2</span>). <span class="Examples">Example 2</span> shows a speed skier on a 45 degree slope accelerating to terminal velocity.</p>    
    <table width="286"><tr><td>
	\begin{flalign*}
	&\large  F_D = F_s \\
	&\large  \frac{1}{2}C_D \rho A v^2 = -mg \sin{\theta} \\
	&\large  v = \sqrt{\frac{-2mg \sin{\theta}}{C_D \rho A}} \\
	\end{flalign*}
		
		</td></tr>
      <tr>
        <td>Figure 2: Derivation of terminal velocity</td></tr></table>
    <p><hr></p>
			
	<!--  Skier Terminal Velocity  -->
    <table>
    <tr>
		<td>
			<embed src="../exsc362/edge/terminalvel/index.html" width="700" height="570">
		</td>
		</tr>
		<tr>
			<td><a href="../exsc362/edge/terminalvel"><b>Example 2:</b></a> A skier reaching terminal velocity. Notice how the accelerations get smaller as the skier approaches terminal velocity. This is due to the smaller resultant external force as the drag force approaches the force of gravity. The example is playing at 3x regular speed.</td></tr></table>
    
    <p>&nbsp;</p><h2>Lift Force</h2>
      <p>The second component of dynamic fluid forces is the lift  force.  The lift force acts perpendicular to the motion of a body through a fluid. This does not necessarily  act straight up.  The lift force could in  fact act downward, upward, from the side, or  any other direction.  The lift force does not hinder the relative  motion of the object, but its effects change the direction of motion.  Lift occurs due to <span class="Definitions">Bernoulli's principle</span>.  The faster moving fluids on one side of an object will create a lower pressure based upon shape differences.  Lift  force (F<sub>L</sub>) is equal to one half the  product of the coefficient of drag (C<sub>L</sub>), the density of the fluid  (&rho;), the total surface are of the object (A), and the squared relative  velocity of the object with respect to the fluid (v<sup>2</sup>) (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="Lift force equals 1/2 times the coefficient of lift times air density times area times the square of velocity" src="images/lift.gif" /></span></a></span>).</p>
      <p><strong>Differences between lift and drag force equations:</strong></p>
      <ul>
        <li>The coefficient of lift (C<sub>L</sub>) typically has a different value than the coefficient of drag (C<sub>D</sub>). For example a shot put has a drag coefficient of about 0.6, but would have a lift coefficient of 0. An airplane wing in a certain position might have a drag coefficient of 0.10 and a lift coefficient of 1.25</li>
        <li>The area (A) in lift force is typically measured from the total surface area rather than the frontal surface area which the drag force equation uses.</li>
      </ul>
      <p>It is possible to demonstrate the lift force when you are  traveling as a passenger in a car.  Reach  your hand out the window with your fingers extended and palm facing down.  As you supinate (turn the palm upward) your  forearm you will feel forces causing your hand to move upward.  This upward movement was cause by an upward  lift force.  As you then pronate (turn  the palm downward) your forearm past its original horizontal position, you will  feel forces causing your hand to move downward.   This motion is again caused by the lift force.  However, the lift force this time is acting  downward instead of upward.  Other common  example of lift forces include wings on planes, rudders on boats, spoilers on  the rear of race cars, and hand positioning for various swimming strokes.  Most of the common examples of lift forces  have elongated shapes parallel to the fluid flow, but objects that are not  longer in length in one direction, such as a ball, can also generate lift  forces.</p>
<p>&nbsp;</p><h2>Magnus Effect</h2>
<p>You  may have wondered how a baseball curves when thrown by a pitcher, or how a  tennis ball dives down to land just inside the court.  You may have even seen soccer players, like  David Beckham, kick a soccer ball that moves in the shape of a banana to elude  defenders and still go inside the goal.   This can be explained using <span class="Definitions">Bernoulli's principle</span> and the <span class="Definitions">Magnus effect</span>.  In 1738, Daniel Bernoulli  discovered that faster moving fluid molecules produce less pressure than do  slower moving fluid molecules.  This is  known as Bernoulli&rsquo;s principle.  Later, in  1852, Gustav Magnus, a German scientist, discovered that lift forces are  produced by the spinning of round objects. Thus, the Magnus effect is the force  that results from spinning objects, and the lift force caused by a spinning  object is known as the Magnus force.   When a ball, let&rsquo;s use the tennis ball example, has top spin, the top side of the ball slows down the fluid coming into contact with it while the bottom side either speeds it up or at least does not slow it down at much. This leads to a faster moving fluid on the bottom of the ball compared with the top.  Remembering Bernoulli&rsquo;s  principle that high velocity fluids produces a low pressure area, and low  velocity fluids produce a high pressure area, the pressure on the top side of  the ball is higher than the pressure on the bottom side.  This difference in pressure results in a  Magnus force acting in the high to low pressure direction, pushing the tennis  ball downward.  A simpler way to think  about the Magnus effect is to think of the direction of the spin on the  ball.  The Magnus force causes the path  of the object to deviate in the direction of the spin (<span class="Examples">Video 2</span>). </p>
    
        <div class="iframe-container">
    <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067126082001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
	</div>
<br>
<strong>Video 2:</strong> The Magnus Effect on a volleyball serve


<p>&nbsp;</p><h2>Swimming</h2>
    <p>Only three fluid forces exist (buoyancy, drag, and lift). Buoyancy only works vertically upwards, and we typically think of drag force as working backwards. Lift forces are usually considered with airplane lift or automobile spoilers. None of these forces appear at first glance to propel a swimmer forwards. However, drag and lift forces are not limited in the directions they may push. When a swimmer moves an arm  in the negative direction, the drag force becomes positive. This is the main component of the forwards propulsion of a swimmer. There may also be a small component of lift force from the hand in certain strokes when the hand is moving in a vertical direction.</p>
    <p><!-- end #mainContent -->There is also a large component of negative drag placed on a swimmer's body as they move forwards.  This can be reduced through the swimmer's buoyancy and using a technique that elevates the body so that more of the negative drag comes from the air rather than the water.</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
  
  
            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                <h2>Equations</h2>
	\begin{flalign*}
	&\large  \rho = \frac{m}{V} \\
	\end{flalign*}
    <h5>Equation 1: Density (&rho;) is mass (m) divided by volume (V).</h5>
    
	\begin{flalign*}
	&\large  F_D = \frac{1}{2}C_D\rho Av^2 \\
	\end{flalign*}
    <h5>Equation 2: Drag force (F<sub>D</sub>) equals the product of 0.5, the coefficient of drag (C<sub>D</sub>), the density of the fluid (&rho;), the frontal surface area (A), and the velocity squared (v<sup>2</sup>).</h5>
    
	\begin{flalign*}
	&\large  v = \sqrt{\frac{-2mg \sin{\theta}}{C_D \rho A}} \\
	\end{flalign*}
    <h5>Equation 3: Acceleration is based upon change in velocity (m/s) and time (s).</h5>
    
				
    \begin{flalign*}
	&\large  F_L = \frac{1}{2}C_L\rho Av^2 \\
	\end{flalign*}
    <h5>Equation 4: Lift force (F<sub>L</sub>) equals the product of 0.5, the coefficient of drag (C<sub>L</sub>), the density of the fluid (&rho;), the total surface area, and the velocity squared (v<sup>2</sup>).</h5>
    
				
    <p>&nbsp;</p>
    
    <h2>Practice</h2>

<!--Problem 1-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">
<p>An airplane is taking off with the following conditions: </p>
<table border="0">
    <tbody>
        <tr>
            <td>Drag coef: <input class="inputBox" id="txt_CD" type="text" style="width: 40px;" value="0.14" /></td>
        </tr>
        <tr>
            <td>Lift coef: <input class="inputBox" id="txt_CL" type="text" style="width: 40px;" value="1.2" /></td>
        </tr>
        <tr>
            <td>Frontal area (m<sup>2</sup>): <input class="inputBox" id="txt_FArea" type="text" style="width: 40px;" value="87" /></td>
        </tr>
        <tr>
            <td>Total surface<br />
            area (m<sup>2</sup>): <input class="inputBox" id="txt_Area" type="text" style="width: 40px;" value="920" /></td>
        </tr>
        <tr>
            <td>Air density<br />
            (kg/m<sup>3</sup>): <input class="inputBox" id="txt_Density" type="text" style="width: 40px;" value="1.13" /></td>
        </tr>
        <tr>
            <td>Ground vel (m/s): <input class="inputBox" id="txt_Vel" type="text" style="width: 40px;" value="135" /></td>
        </tr>
        <tr>
            <td>Headwind (m/s): <input class="inputBox" id="txt_Wind" type="text" style="width: 40px;" value="12" /></td>
        </tr>
    </tbody>
</table>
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
            <div class="problemText">Drag (kN):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer1" type="text" /></td>
        </tr>
        <tr>
            <td align="right">
            <div class="problemText">Lift (kN):</div>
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
<p>For drag force, use the frontal area.  For lift force, use the total surface area.  With the results being such large numbers, the units of kiloNewton are used for the answers.</p>
</div>
</div>
</div>
</div>
<br />
<!--Problem 2-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">A 75-kg skier is gliding down a slope of <input class="inputBox" id="txt_Angle" type="text" value="30" /> deg. The drag coefficient is <input class="inputBox" id="txt_CD2" type="text" value="0.8" />. The air density is <input class="inputBox" id="txt_Density2" type="text" value="1.1" /> kg/m<sup>3</sup>.  the frontal surface area is <input class="inputBox" id="txt_FArea2" type="text" value="0.9" /> m<sup>2</sup>. Ignoring friction between the skis and ground, what will be his terminal velocity?</div>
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
            <div class="problemText">Vel (m/s):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer3" type="text" /></td>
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
<p>Be careful with the order of operations as you enter the numbers into your calculator. Also, realize that the equation has a square root symbol.</p>
</div>
</div>
</div>
</div>

<br />
<div class="cqProblem">
        <div class="main">
        	<div class="cqpanel">
                 <div id="cqtitle">
                     <h2>Concept</h2>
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

	            <div class="footer">
						<hr>
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
    </div>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/jquery-1.11.3.min.js"></script>
    <script src="js/bootstrap.js"></script>
    <script type="text/javascript" src="js/quizfluidmechanics.js"></script>
    <script>w3.includeHTML();</script>
	
	<script type="text/javascript">

//Get solvedArray from database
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter10intro", true);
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
