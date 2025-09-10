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
    <title>Angular Kinetics</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probangularkinetics.js"></script>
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
		<p>Chapter 9: Angular Kinetics</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1>Chapter 9: Angular Kinetics</h1>
        <h2>Objectives</h2>
                <ul>
                    <li>Define angular inertia</li>
                    <li>Explain Newton's laws of motion related to angular motion.</li>
                    <li>Describe the connection between angular impulse and angular momentum</li>
                </ul>


                
		<p>&nbsp;</p>
                <h2>Introduction</h2>
		
		
		<div id="content01"></div>
		
		
                <p>As with linear motion, we have already discussed the descriptors of angular motion using terms such as angular displacement, angular velocity, and angular acceleration.  Similarly, as we discussed the forces that cause changes in linear motion, we will now discuss the forces that influence angular motion.</p>
                
		<p>&nbsp;</p><h2>Connection Between Linear and Angular Kinetics</h2>
                <table width="385" border="0">
                    <tr>
                        <td width="176"><strong>Linear</strong>
                        </td>
                        <td width="165"><strong>Angular</strong>
                        </td>
                    </tr>
                    <tr>
                        <td>m mass</td>
                        <td>I Angular inertia</td>
                    </tr>
                    <tr>
                        <td>F Force</td>
                        <td>T Torque</td>
                    </tr>
                    <tr>
                        <td>L Linear Momentum</td>
                        <td>H Angular Momentum</td>
                    </tr>
                </table>
		
                
		<p>&nbsp;</p><h2>Newton&rsquo;s First Law of Motion (Angular Version)</h2>
                <p>According to Newton&rsquo;s first law of motion, a force must be applied to a static object to cause it to move.  When considering linear motion, we know that the amount of force needed to move the object is related to the mass of the object.  When considering angular motion, the same law applies, but what causes the resistance?  Resistance is caused by the mass of the object and the distribution of that mass relative to the axis of rotation.  The value of this resistance to rotation is called the &ldquo;<span class="Definitions">moment of inertia</span>&rdquo;, which is symbolized by the letter &quot;I&quot;.

                    <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="Inertia around the center of mass of an object equals mass times the square of radius of gyration." src="images/eq inertia1.gif" /></span>
                    </a>
                    </span> shows how I is calculated for the situation when the object is rotating around its center of mass. The <span class="Definitions">radius of gyration</span> is the root mean square distance of each point on an object relative to its center of mass. The root mean square is caluculated by squaring the distance from the center of mass to every point on the object, adding those distances together, then taking the square root of that sum.</p>

                <table width="300" align="left" hspace="10">
                    <tr>
                        <td><img src="images/inertia.jpg" hspace="10" align="left" width="277" class="img-responsive" alt="Examples of how angular impulse is calculated for various objects" />
                        </td>
                    </tr>
                    <tr>
                        <td><strong>Figure 1:</strong> Moment of inertia for various shapes. &quot;r&quot; represents the radius of cirlcles. These formulas can be connected to the radius of gyration of Equation 1, but it is not a linear relationship.</td>
                    </tr>
                </table>

                <p>Calculating moment of inertia can be very complex. Notice the simple shapes of <span class="Figures">Figure 1</span>. The angular inertia formula for them, assuming they are a constant density throughout, are given. The human body and other complex shapes are often modeled as a combination of multiple simpler shapes when calculating moment of inertia.</p>
                <p>The resistance to angular rotation is dependent on where the mass of the object is located.  Think about a spinning figure skater.  At the beginning of the spin, her arms and leg are outstretched (her mass is distributed further from the axis of rotation).  By the end, she has pulled her arms and legs in towards the axis of rotation and is now able to spin faster.  During spins, the skater is rotating about a longitudinal axis.</p>
                <p class="GroupQuestion">
                    <br />
                </p>
                <p class="GroupQuestion">Angular momentum, radius of gyration, and angular velocity in:
                    <br /> &nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="spin.html" class="LNKCrosslink">Skating</a>
                    <br /> &nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="platformdive.html" class="LNKCrosslink">Diving</a>
                </p>
                <p class="GroupQuestion">The shape of the human body influences its moment of inertia.  The majority of our mass is located closer to the center of mass.  Our limbs are relatively light compared to our trunk.  Additionally, our segments are tapered – decreasing in size and mass as you get further from the attachment to the trunk.  Again, more mass located closer to the &ldquo;middle&rdquo; of the body decreases the moment of inertia of the body.</p>
                <p>As seen in the previous example, athletes take advantage of altering the moment of inertia of their whole bodies to perform various tasks, regardless of which axis they are rotating around.  When a diver or gymnast needs to complete a certain number of flips in the air, they will rotate in a tucked position, rather than laid out (or stretched out).  This position decreases the moment of inertia of the body as they complete the required rotations.</p>
                <p>Our limbs are tapered (the mass of the limbs and many segments of the body is distributed more towards the proximal end). This is a benefit when considering Newton's first law of motion related to angular motion. We are able to rotate our limbs faster and with less resistance. Part of the ability for many distance runners to move fast with good economy deals with the mass distribution of the lower leg (<span class="Figures">Figure 2</span> &amp; <span class="Examples">Video 1</span>).
                    <br />
                    <table border="0" width="280" cellpadding="10" align="left">
                        <tr>
                            <td><img align="left" hspace="0" src="images/lagattaperedleg.jpg" width="255" class="img-responsive" alt="An elite distance runners lower leg showing the long tendon with the mass of leg very proximal leading to a lower angular inertia." />
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Figure 2:</strong> Tapered limbs allow for improved economy of movement and speed of rotating limbs due to a lower angular inertia.</td>
                        </tr>
                    </table>
                    Objects can rotate around many different axes. However, in many cases, we often force objects to rotate around an axis that does not go through its center of mass.  Examples include swinging a tennis racquet, a baseball bat, or a golf club.  An axis that does not go through an object&rsquo;s center of gravity is called an eccentric axis.  This makes calculating the moment of inertia slightly more complex.  For this, we use <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="Inertia around an axis offset from the center of mass equals mass times the square of radius of gyration plus mass times the square of radius of rotation." src="images/eq inertia2.gif" /></span>
                    </a>
                    </span>.
                    <p>Although athletes usually rotate around an axis going through the whole body center of gravity, segments of the body often don&rsquo;t rotate about an axis going through their individual centers of gravity.  For example, think of a runner&rsquo;s leg.  As they push off after stance, a runner flexes his/her knee and hip as they go through the swing phase.  Partially, this is to ensure that the foot clears the floor, but it has an added advantage in how it influences the moment of inertia of the leg.  As the leg rotates, it is rotating around the hip joint center, which is at one end of the leg.  When extended, mass is located as far away from the axis of rotation as the full length of the leg.  That distribution creates a large moment of inertia.  When the knee is flexed, the mass of the leg is located closer to the hip joint center, thereby decreasing the moment of inertia of the leg about the axis of rotation.</p>

                    <div class="iframe-container">
						<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5071342912001" allowfullscreen webkitallowfullscreen mozallowfullscreen width="720" height="480"></iframe>
		</div>
                    <br />

                    <strong>Video 1:</strong> Angular inertia about the hip in distance running.

                    <p>&nbsp;</p>

                    <p>Remember back to linear kinetics and our discussion of linear momentum – a concept that allows us to examine the effects of mass and velocity together.  Angular moments are calculated using the angular equivalents to mass and velocity – moment of inertia and angular velocity. Therefore, it is also influenced by the mass of the object, the distribution of the mass, and the velocity at which the object rotates (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="Angular momentum equals inertia times angular velocity" src="images/eq angmom.gif" /></span>
                        </a>
                        </span>).</p>
                    <p>Let&rsquo;s look at the angular momentum of a golf club.  Often, one of the goals of hitting a golf ball is to transfer a large amount of linear velocity to the ball.  If the golfer can develop a large amount of <span class="Definitions">angular momentum</span> with the club, there is a greater potential to transfer more linear velocity to the ball.  How can the golfer develop a lot of angular momentum?  Remember the factors that influence angular momentum – mass of the object, distribution of the mass, and the angular velocity of the object.  So a heavier, longer golf club swung at the same angular velocity as a shorter, lighter one will have more angular momentum.  This comparison of angular momentum is only valid if both clubs are swung at the <strong>same angular velocity</strong>.  Of course this is more difficult with an object of greater mass, or an object that&rsquo;s longer (once again, due to the moment of inertia of the object).  Tricky, isn&rsquo;t it?  What&rsquo;s a golfer to do?  We&rsquo;ll discuss that later…
                        <br />
                        <br /> Quantifying angular momentum for a rigid body (like a golf club) is relatively simple.  However, the human body is much more complex (of course!). We have multiple segments of different shapes, sizes, and orientations.  In this case, we add the angular momentum for each individual segment and can approximate the total body angular momentum.
                        <br />
                    </p>
                    
		<p>&nbsp;</p><h2>Conservation  of Angular Momentum</h2>
                    <p>In the absence of external torques, the total angular momentum of a given system remains constant.  However, even under these conditions, moment of inertia and angular velocity can change.  </p>
                    <p>Let&rsquo;s use another example from figure skating.  To be competitive internationally, male figure skaters should be able to do at least one quadruple revolution jump.  This means that they need to rotate 4 times within a fraction of a second.  In order to do that successfully, the skater needs to generate a lot of angular momentum.  When a skater is in the air, no external torques are being applied to the body.  Therefore, the skater needs to generate all the necessary angular momentum before leaving the ice.  Why do they need a lot of angular momentum?  The ability to complete the rotations is dependent on how fast they can spin in the air (angular velocity).  Once the skater has left the ice, there is an inverse relationship between moment of inertia and angular velocity (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="Angular momentum equals inertia times angular velocity" src="images/eq angmom.gif" /></span>
                        </a>
                        </span>).  Since they are probably not losing mass in the air, the change in moment of inertia throughout the flight phase of the jump will only be related to changing body position (or the distribution of the mass).  When the skater takes off for a jump, his arms are extended away from the body.  Once in the air, he pulls his arms in close to his trunk, decreasing his moment of inertia and, since H is constant, increasing his angular velocity.  In order to stop rotating before he lands, he repeats the process in reverse – he extends his arms (increasing his total body moment of inertia) and slows rotation.</p>
                    <p>Although total body angular momentum when the sum of external torques is zero, an athlete can transfer angular velocity from one part of the body to another, which changes the amount of angular momentum associated with different parts of the body.  <span class="Figures">Example 1</span> shows how the velocities of the transverse and longitudinal axes change while total angular momentum of the body stays constant.  After the diver leaves the springboard, his upper body has a greater angular velocity than his lower body. As he completes the somersault, he kicks his legs out, transferring angular momentum to his legs.  This changes the moment of inertia of his whole body and slows the rotation of the somersault.  Now he has to switch axes of rotation and start rotation about the long axis of his body.  He does this by changing the orientation of his body and initiating a twisting rotation. Throughout this whole process, he maintains the angular momentum that he left the board with.  How he uses his body and manipulates the angular momentum throughout the dive dictates whether or not the dive is successful.</p>
                    <p class="GroupQuestion">Video of diving with graphs of angular velocity around each axis</p>
                    <h2>Newton&rsquo;s  Second Law of Motion (<span class="App">Mechanics of Motion App - See how varying angular inertia affects angular and linear velocity</span>)</h2>
                    <p>Just as a linear force applied to a mass produces a linear acceleration (F = ma), a net external torque applied to a mass produces an angular acceleration (T = Iα, <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="Torque equals the product of inertia and angular acceleration" src="images/eq torqueinertia.gif" /></span>
                        </a>
                        </span>).  This helps us understand the forces on joints as motion is produced.  If we know the moment of inertia of the involved segments and the angular acceleration of the joint during the movement, we can determine how much torque is required to create that movement.  Going one step further, if we know the location of the muscle attachments relative to the axis of rotation of the joint, we can determine how much force muscles need to exert to produce the motion.  For example:</p>
                    <p>How much force do the knee extensors need to exert to produce an angular acceleration of 15 rad/s<sup>2</sup>?  The mass of the lower leg and foot are 7.34 kg, the radius of gyration is 23 cm, and the knee extensors insert on the tibia at an angle of 70° at a distance of 6 cm from the axis of rotation at the knee.</p>

                    
				
						<div style="display: flex; align-items: center;">
  <div style="flex: 1;">
	  \begin{align*}
				\large &\text{Yellow line is the distance from insertion on tibia to} \\
				\large &\text{axis of rotation (0.06m). They insert at an angle} \\
				\large &\text{of 70 degrees to the line of force (blue line) of} \\
				\large &\text{the knee extensors (patella tendon).} \\
						\\
				\large &\perp d (black\ line) = 0.06(sin70^\circ) = 0.046m\\
						\\
				\large &I = m k^2\\
				\large &I = 7.34(0.23)^2\\
				\large &I = 0.388 kg m^2\\
						\\
				\large &T = I \alpha\\
				\large &T = 0.388(15)\\
				\large &T = 5.82(Nm)\\
						\\
				\large &I = F \perp d\\
				\large &5.82 = F(0.046)\\
				\large &F = 127N\\
				
				\end{align*}
							</div>
							<div>
							<p class="GroupQuestion"><img src="images/kneeextension.jpg" width="251" class="img-responsive" alt="A runner's knee showing the distance from the joint axis to the line of force of the tendon" />
							</div>
		</div>
                    </p>
                    <p>
                        <br />
                        <br /> Of course, this is something of a simplification of this action, since we&rsquo;re only taking the knee extensors into account, but it gives us an idea of how much force is required to perform motion. Also, when the foot is in contact with the ground, there are large external forces that must be considered requiring muscle forces much higher than 291N.</p>
                    <p>Torque is also equal to the change in angular momentum over the change in time.  Remember that one of the ways we could manipulate linear momentum was to change the impulse applied to the object.  The same principle works here, except now we&rsquo;re changing angular impulse.  Angular impulse is equal to the product of torque and time (angular impulse = T&Delta;t).  So our angular impulse-momentum relationship is represented by <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 5<span><img alt="Torque times time equals the change in angular momentum" src="images/eq angimpmom.gif" /></span>
                        </a>
                        </span>
                        <p>A change in angular momentum can affect an object in four ways.  First, as we have discussed, it can result in a change in the object&rsquo;s angular velocity.  Second, it may result in a change in the direction of the axis of rotation.  Third, it may result in a change in the object&rsquo;s moment of inertia. Fourth, some combination of the first three possibilities may occur (<span class="Examples">Video 2</span>).</p>

						<div class="iframe-container">
                        	<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5071343694001" allowfullscreen webkitallowfullscreen mozallowfullscreen width="720" height="480"></iframe>
						</div>
						<br />

                        <strong>Video 2:</strong> Angular impulse and momentum changes in hammer throwing

                        <p>&nbsp;</p>



                        <h2>Newton&rsquo;s  Third Law of Motion</h2>
                        <p>When Newton&rsquo;s Third Law of Motion is applied to angular motion, it states that for every torque exerted by one body on another, there is an equal and opposite torque exerted by the second body on the first.  While this applies to two separate bodies, it can also be applied to one body with multiple segments rotating about the same axis.  </p>
                        <p>

							<video style="height: auto; max-height: 640" controls>
  <source src="movies/beam.mp4" type="video/mp4">
  <source src="movies/beam.webm" type="video/webm">
  Your browser does not support HTML5 video.
</video><br>
			<strong>Video 2:</strong> Balancing torques in gymnastics<br>
				<p>&nbsp;</p>

							
							
                            When a baseball player swings a bat, his feet are planted firmly on the ground.  His arms and trunk rotate towards the pitcher.  If his feet were not planted firmly on the ground, his lower body would rotate away from the pitcher.  Similarly, let&rsquo;s look at the gymnast pictured here, who is trying to maintain balance after landing on one foot. After her left foot touches the beam, she rotates here right leg back and forth around a transverse axis. Due to Newton's third law, when she angularly accelerates her leg clockwise, the rest of the body angularly accelerates counter-clockwise and vise-versa.</p>
                        
		<p>&nbsp;</p><h2>Conclusion</h2>
                        <p>As with linear motion, much of angular motion is explained by Newton&rsquo;s laws of motion.  Inertia is a quantification of an object&rsquo;s resistance to rotation, which is based on the mass of the object and the distribution of that mass about the axis of rotation.  Angular momentum is dependent on an object&rsquo;s moment of inertia and its angular velocity.  Angular momentum remains constant if no external torques are acting on the body, though angular velocity can change (as long as the object&rsquo;s moment of inertia changes as well).  If a net external force is applied to the body, an angular acceleration will result that is proportional to the object&rsquo;s moment of inertia.  The angular impulse-momentum relationship helps us understand how to manipulate an object&rsquo;s angular momentum.  Finally, for every torque exerted by a body (or body segment), an equal and opposite torque is exerted onto that body.</p>
                    </p>
                    <p>&nbsp;</p>
                </p>
            </div>


<!-- ***Equations and Problems*** -->

            <div class="right">

                <h2>Equations</h2>
                				
				\begin{flalign*}
				\large & I = m k^2 \\
				\end{flalign*}	
				
                <h5>Equation 1: Angular inertia (I) when the object is rotating around its center of mass equals the product of mass (m) and the radius of gyration (k) squared. Only k is squared not m.</h5>

				\begin{flalign*}
				\large & I_b = m k^2 + m r^2\\
				\end{flalign*}	
				
                <h5>Equation 2: When the object is not rotating around its center of mass, this equation should be used. The angular inertia (I) around the axis (b) equals mass (m) times the radius of gyration squared plus the mass (m) times the radius of rotation (r) squared.</h5>
                
				\begin{flalign*}
				\large & H = I \omega \\
				\end{flalign*}
				
                <h5>Equation 3: Angular momentum (H) equals the product of angular inertia (I) multiplied by angular velocity (&omega;). The angular velocity must be in radians/s.</h5>

				\begin{flalign*}
				\large & T = I \alpha\\
				\end{flalign*}
				
                <h5>Equation 4: Torque (T) equals force multiplied by perpendicular distance, but can also be found as inertia (I) multiplied by angular acceleration (&alpha;).</h5>

				\begin{flalign*}
				\large & T \Delta t = \Delta (I \omega)\\
				\end{flalign*}
				
                <h5>Equation 5: Angular impulse (T&Delta;t) equals the change in angular momentum &Delta;(I&omega;).</h5>
                <p>&nbsp;</p>
                <p>&nbsp;</p>

                <!--     Sample Problems     -->

                <h2>Practice
  <!-- end #sidebar1 --></h2>
                <p>


                    <!--Problem 1-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">
                                <p>A
                                    <input class="inputBox" id="txt_Mass" type="text" value="2.0" />-kg object is spinning around its center of mass. The radius of gyration is
                                    <input class="inputBox" id="txt_Radius" type="text" value="15" /> cm. What is the object's angular inertia around its center of mass?</p>
                            </div>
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
                                            <div class="problemText">Angular
                                                <br /> Inertia (kgm<sup>2</sup>):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer1" type="text" />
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
                                    <p>Make sure you convert the radius of gyration into meters. Then, square only the radius of gyration.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                    <!--Problem 2-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">
                                <p>A
                                    <input class="inputBox" id="txt_Weight" type="text" value="140" />-lb diver performs a 1 ½ flip off a diving board. While spinning
                                    <input class="inputBox" id="txt_AngVel" type="text" value="1220" /> deg/s, the diver has a radius of gyration of
                                    <input class="inputBox" id="txt_Radius2" type="text" value="0.3" />m. What is the angular momentum at this point?</p>
                            </div>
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
                                            <div class="problemText">Angular
                                                <br /> Momentum
                                                <br /> (kgm
                                                <sup>2</sup>/s):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer2" type="text" />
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
                            <div class="inf" id="inf2">Extra help</div>
                            <br />
                            <br />
                            <div class="article">
                                <div class="panel" id="panel2">
                                    <p>Make sure you convert the radius of gyration into meters. Then, square only the radius of gyration.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                    <!--Problem 3-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">
                                <p>A hammer thrower takes the angular velocity of the hammer from
                                    <input class="inputBox" id="txt_AngVel2" type="text" value="450" />deg/s to
                                    <input class="inputBox" id="txt_AngVel3" type="text" value="920" />deg/s in
                                    <input class="inputBox" id="txt_Time" type="text" value="4.5" />s. The angular inertia of the hammer is
                                    <input class="inputBox" id="txt_Inertia" type="text" value="20" />kgm<sup>2</sup>. What is the average torque required to generate this acceleration?<img alt="" src="../onlinebook/images/mtsac130.jpg" style="width: 190px; height: 201px;" />
                                </p>
                            </div>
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
                                            <div class="problemText">Torque (Nm):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer3" type="text" />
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
                                    <p>The angular velocity must be converted to rad/s. Newton's 2nd law for angular motion can be used to solve for the torque.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                    <!--Problem 4-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">
                                <p>A leg is swinging through knee extension at
                                    <input class="inputBox" id="txt_AngVel4" type="text" value="458" />deg/s. To stop the knee extension in
                                    <input class="inputBox" id="txt_Time2" type="text" value="0.2" />s, how much torque must be generated by the knee flexors? Angular inertia of the lower leg and foot is
                                    <input class="inputBox" id="txt_Inertia3" type="text" value="0.7" />kgm<sup>2</sup>.</p>
                            </div>
                            <table border="0">
                                <tbody>
                                    <tr>
                                        <td>
                                            <!--Solve Button-->
                                            <button id="btn_Solve4">Show Answer</button>
                                        </td>
                                        <!--New Problem Button-->
                                        <td>
                                            <button id="btn_NewProblem4">New Problem</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <table border="0">
                                <!--Answer 1-->
                                <tbody>
                                    <tr>
                                        <td align="right">
                                            <div class="problemText">Torque (Nm):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer4" type="text" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colspan="2">
                                            <input class="answerBox" id="txt_Solved4" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <br />
                            <div class="inf" id="inf4"> Extra help </div>
                            <br />
                            <br />
                            <div class="article">
                                <div class="panel" id="panel4">
                                    <p>First, convert the angular velocity to radians per second. The angular impulse-momentum equation is a good one to use to solve this problem.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                    <!--Problem 5-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">
                                <p>A
                                    <input class="inputBox" id="txt_Mass2" type="text" value="0.8" />-kg baseball bat is swinging at 155 rad/s. The radius of rotation is
                                    <input class="inputBox" id="txt_Radius4" type="text" value="1.21" />m. The bat has a radius of gyration of
                                    <input class="inputBox" id="txt_Radius5" type="text" value="0.22" /> m. What is the angular inertia of the bat?</p>
                            </div>
                            <table border="0">
                                <tbody>
                                    <tr>
                                        <td>
                                            <!--Solve Button-->
                                            <button id="btn_Solve5">Show Answer</button>
                                        </td>
                                        <!--New Problem Button-->
                                        <td>
                                            <button id="btn_NewProblem5">New Problem</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <table border="0">
                                <!--Answer 1-->
                                <tbody>
                                    <tr>
                                        <td align="right">
                                            <div class="problemText">Angular
                                                <br /> Inertia (kgm<sup>2</sup>):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer5" type="text" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colspan="2">
                                            <input class="answerBox" id="txt_Solved5" style="width: 180px; height: 30px; background-color: #ffffff;" type="text" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <br />
                            <div class="inf" id="inf5"> Extra help </div>
                            <br />
                            <br />
                            <div class="article">
                                <div class="panel" id="panel5">
                                    <p>Only the mass and two radii are needed to solve this problem.</p>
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
    <script type="text/javascript" src="js/quizangularkinetics.js"></script>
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter09intro", true);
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






