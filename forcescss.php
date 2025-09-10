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
     
    // Everything below this point in the file is secured by the login system 
     
    // We can display the user's username to them by reading it from the session array.  Remember that because 
    // a username is user submitted content we must use htmlentities on it before displaying it to the user. 
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Forces</title>
	
	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Anton" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/definitions.js"></script>
    <script language="javascript" type="text/javascript" src="js/probforces.js"></script>
	<script src="https://www.w3schools.com/lib/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	<script>
	  window.dataLayer = window.dataLayer || [];
	  function gtag(){dataLayer.push(arguments);}
	  gtag('js', new Date());

	  gtag('config', 'UA-109277761-1');
	</script>

	<style>
		@media (max-width: 1000px) {
			.grid-container  {
			grid-template-areas: 'header' 
			'left'  
			'right' 
			'footer';
		}
	</style>
	
</head>

<body>
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><img src="images/header.png" width="732" height="height" style="max-width: 100%" alt=""/>
		<p>Chapter 1: Forces</p>
		<div w3-include-html="navbarcss.html"></div>
    </div>
	
	<div class="left">
        <h3>Objectives</h3>
			<ul>
                <li>Define force, friction, weight, mass, resultant force, equilibrium</li>
                <li>Combine forces into a resultant</li>
                <li>Calculate force components</li>
                <li>Demonstrate proper unit conversions</li>
            </ul>

                <h2>Chapter 1: Forces</h2>
                <p>What makes Usain Bolt (100m and 200m world record holder) run so fast?</p>
		
				<div class="iframe-container">
                	<iframe width="420" height="315" src="https://www.youtube-nocookie.com/embed/I5YsIxaLxsA?rel=0" frameborder="0" allowfullscreen></iframe>
				</div>
				<div class="iframe-container">
		        	<iframe width="420" height="315" src="https://www.youtube-nocookie.com/embed/Q1Byq6V4WWo?rel=0" frameborder="0" allowfullscreen></iframe>
				</div>
		
                <p>Is it his ability to reposition his limbs faster than anyone else?  Is it his desire to win?  Is it his height, fast twitch fiber ratio, or what?  The vertical ground reaction force is the primary determinant of a sprinters maximum speed. Forces have the ability to accelerate an object.  They are a push or a pull that is typically measured in pounds or Newtons (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/weight.gif" /></span></a></span>). In the example of Usain Bolt, once he is up to his top speed, you might wonder why force is needed since he is not accelerating towards the finish line any more (he’s maintaining his speed).  However, there are very large forces pushing vertically (<span class="Figures">Figure 1</span>) with each step.  In elite sprinters, these forces may exceed 8 times body weight.  Runners move vertically up and down with each step due to the vertical ground reaction force and gravity.  As greater peak vertical ground reaction forces are generated, the foot spends less time on the ground and greater running speeds are attained.</p>
                <table align="left" hspace="10" width="300" border="0" cellpadding="0">
                    <tr>
                        <td><img src="images/foot on ground.jpg" alt="" width="281" height="height" style="max-width: 100%" />
                        </td>
                    </tr>
                    <tr>
                        <td valign="top"><strong>Figure 1:</strong> Vertical force is the main component during the entire time on the ground in constant speed running. Forces can reach over 8 times body weight among elite sprinters. The time on the ground for these elite sprinters is less than 1/10 s.
                            <br>
                            <br>
                        </td>
                    </tr>
                </table>
                <p> Forces are classified as either internal or external. <span class="Definitions">Internal forces</span> act inside the system or body that is being investigated, while <span class="Definitions">external forces</span> consider the forces that are working on the system or body due to its interaction with its surroundings (gravity, air resistance, friction, contact with other objects, etc).</p>
                <p> Forget your current definition for the word “normal”.  In this case, “normal” will refer to the force which works perpendicular to the surface (a foot with the ground, a hand gripping a tennis racquet, the legs of a chair on the floor, etc).  In walking or running, the <span class="Definitions">normal force</span> is fairly easy to visualize.  However, there are times when the normal force is difficult to picture.  Consider someone gripping a tennis racquet.  Here, the force of the hand squeezing the grip that is perpendicular to the grip is the normal force.  This will occur at multiple locations around the grip.</p>
                <h3>Mass and Weight</h3>
                <p>In a weightroom, it is common to see a plate to put on a barbell that says 10 kg and 22 lb as if they represent the same quantity, but are just different units. However, there is a major difference between these two quantities in how they will be applied in this class. <span class="Definitions">Mass</span> is the measure of the <span class="Definitions">inertia</span> an object has. Inertia is a resistance to a change in motion. If someone holds a bowling ball and swings it side to side, a lot of effort is needed to change its direction. This is due to the inertia. Whether there is gravity or not will not change the effort of changing the ball's direction. <span class="Definitions">Weight</span> is the downwards pull on an object due to its mass and gravity. On earth, gravity pulls on objects at about -9.8 m/s/s. Weight is equal to the product of mass and gravity (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/weight.gif" /></span>
                    </a>
                    </span>). While weight depends upon how much gravity is generated by the location the object is, mass is constant no matter what the influence of gravity is.</p>
                <h3>Static and Dynamic Friction (<span class="App" style="">Mechanics of Motion App - See how friction changes on a slope</span>)</h3>
                <p>Now, let’s determine frictional forces based upon the normal force.  When a normal force is applied between surfaces, friction will be generated.  This <span class="Definitions">friction</span> may be large or small, but will always be in existence.  The magnitude of this frictional force is determined by how large the normal force is and a coefficient of friction (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/friction01.gif" /></span>
                    </a>
                    </span>).</p>
                <p><span class="Definitions">Dynamic friction</span> occurs when two dry surfaces are sliding between each other. When a shuffleboard puck glides across the board, dynamic friction is occuring. In contrast, a shoe on the ground while someone is running should not be moving relative&nbsp; to the surface providing an example of <span class="Definitions">static friction</span>.</p>
                <p>Depending upon the properties of the surfaces of each object a different amount of friction may be generated. For example a ballet slipper will create smaller frictional forces compared with a tennis shoe. Many tables are available online with typical coefficients of friction for various materials. For most situations, the cofficients for static and dynamic friction are different with the coefficient of static friction typically being a little bit greater.</p>
                <p>For dynamic friction, the <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/friction01.gif" /></span>
                    </a>
                    </span> provides the magnitude of the frictional force. For static friction, the same equation provides the maximum amount of friction that can occur before the objects would begin to slip (<span class="Examples">Video 1</span>). </p>
                <div class="iframe-container">
					<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067112940001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
				</div>


                <br />
                <strong>Video 1:</strong> Static versus dynamic friction.

                <h3>&nbsp;</h3>
                <h3>Rolling Friction</h3>
                <p>When a bicycle is moving along a road, <span class="Definitions">rolling friction</span> occurs. <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="" src="images/friction02.gif" /></span>
                    </a>
                    </span> shows how this is calculated. The coefficent of friction depends upon the properties of the two objects, but will have a different value than the static or dynamic frictions.</p>
                <h3>Resultant Force</h3>
                <p>When a cyclist is riding, an athlete is running, a tennis player serving, or any similar activity is occuring, there are multiple forces at work. Internal forces include any force working within the body or object under investigation. External forces are those forces working outside the body. </p>
                <ul>
                    <li>Internal forces on a cyclist: The cyclist has internal (muscle) forces at work which lead to the pedals being rotated. There are also forces placed on ligaments, bones, and other tissues within the body.</li>
                    <li>External forces on a cyclist: The ground is creating rolling friction on the tires, air is creating resistance on the person and the bicycle, weight is working downwards, and the ground is pushing upwards on the bicycle.</li>
                </ul>

                <table align="left" width="200" border="0" cellpadding="0">
                    <tr>
                        <td><img src="images/forces barringer.jpg" width="200" height="277" hspace="10" vspace="5" align="Left" alt="Jenny Barringer (American Record Holder 3000m Steeplechase)" />
                        </td>
                    </tr>
                    <tr>
                        <td valign="top"><strong>Figure 2:</strong> A steeplechaser about to clear a barrier. The ground reaction forces (horizontal and vertical), body weight, and air resistance are the four external forces at work.</td>
                    </tr>
                </table>

                <p>The overall effect of combining all the external forces working on an object is called a resultant or net force. Let's start with a simple example. Someone is standing still on the ground. There will be two forces at work in this example, body weight (gravity) and a vertical ground reaction force. When these are combined, the resultant force would be zero since the ground reaction force would have an equal magnitude to body weight, but would be in the opposite direction.</p>
                <p>A more complex example would be that of a runner that is accelerating. Using <span class="Figures">Figure 2</span> as an example, let's determine the resultant force (magnitude and direction).</p>
                <h4>Magnitude</h4>
                <p>First, we must combine all parallel forces together. Let's call the running direction positive.</p>
                <p><img src="images/parallel forces.gif" width="301" height="height" style="max-width: 100%" alt=""/>
                </p>
                <p>Now that we have two perpendicular forces, we can place them end to end (see Figure 3) and solve for the length of the resultant using the Pythagorean theorum.</p>
                <p><img src="images/pythagorean.gif" width="236" height="height" style="max-width: 100%" alt=""/>
                </p>
                <h4>Direction</h4>
                <p>The direction of force is determined by using trigonometry. Since, we know the length of all the sides of a right triangle, we could use any of the trigonometric functions to find the angle. Let's use the tangent function since there are no rounding issues with the opposite and adjacent sides. Ground level is typically used as the reference for naming angles in running and walking. So, if we reference horizontal as zero degrees, we can obtain the following.</p>
                <table width="428">
                    <tr>
                        <td><img src="images/inv tangent.gif" width="200"alt=""/>
                        <img src="images/barringer forces resultant.jpg" width="200" height="height" style="max-width: 100%" alt=""/></td>
						<tr><td><strong>Figure 3:</strong> Resultant force (direction and magnitude)</td>
                    </tr>
                </table>
                <p>When a combination of forces are added together and the resultant comes to zero, the situation is in <span class="Definitions">equilibrium</span>.</p>
                <h3>Breaking Resultants into Components</h3>
                <p>Sometimes, you may be requried to take a resultant force and break it into vertical and horizontal components. For, example, if a shot put is throwing with a velocity of 14 m/s at an angle of 40&deg; at a height of 2 m, you can determine how far it will be displaced horizontally, how high it will get, and how long it will be in the air. However, you must first determine the vertical and horizontal components in the following way.</p>
                <p><img src="images/components.gif" width="227" height="269" alt=""/>
                </p>
                <p>The above examples apply to vector quantities (vectors have magnitude and direction, in contrast to scalars which just have magnitude). Common vector quantities related to biomechanics include: force, displacement, velocity, acceleration, work, energy, power, and others. An example of a scalar quantity is speed. The difference between velocity and speed will be focused on in the linear kinematics chapter (<span class="Examples">Video 2</span>).</p>
                <p>When resultant external forces are calculated and add up to zero, the object is in equilbrium. This means the object will not accelerate.</p>

				<div class="iframe-container">
                	<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5071349494001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
				</div>

                <br />
                <strong>Video 2:</strong> Resultants and components.


                <h3>Friction on a Slope</h3>
                <p><span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/friction01.gif" /></span>
                    </a>
                    </span> shows our formula for static and dynamic friction. On level ground, the normal force when no vertical accelerations are happening is equal to the weight of the object making the friction calculation quite simple. However, when on a slope the normal force will not be equal to body weight. If the vertical force working up on the runner going down a 7&deg; slope in Figure 4 is 900 N, the frictional force can be calculated in the following way:</p>

                <table>
                    <tr>
                        <td><img src="images/normal force.jpg" width="500" height="height" style="max-width: 100%" alt=""/>
                        </td>
                    </tr>
                    <tr>
                        <td><strong>Figure 4:</strong> Normal force on a slope. The general formula for normal force is:
                            <br> Normal Force = Vertical Force x cos (angle of the slope).</td>
                    </tr>
                </table>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>Once the normal force is known, we can use the formula for friction to finish the solution. If the coefficient of static friction is 0.6, the maximum friction before slipping would occur would be equal to 536 N.</p>
                <p>A similar approach can be used to determine how much gravity is helping accelerate an object down a slope. </p>
                <table>
                    <tr>
                        <td><img src="images/gravity downhill.jpg" width="500" height="height" style="max-width: 100%" alt=""/>
                        </td>
                    </tr>
                    <tr>
                        <td height="78"><strong>Figure 5:</strong> Downhill acceleration due to gravity on a slope. The general formula for gravity's acceleration down a slope is:
                            <br> F
                            <sub>Slope</sub> = Vertical Force x sin (angle of the slope).</td>
                    </tr>
                </table>
		<p>&nbsp;</p>
                <h3>Conclusion</h3>
                <p>So, what makes Usain Bolt so fast? 1) He can apply forces in a way that accelerate him to a very high velocity in a short amount of time. 2) He is capable of maintaining very high speeds since he can accelerate his body vertically while in contact with the ground with more force than any other sprinter to keep his feet off the ground getting ready for the upcoming step.</p>

                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                <h3>Equations</h3>
                <p><img src="images/weight.gif" width="113" height="30" alt=""/></p>
                <h5>Equation 1: Weight (N) is based upon mass (kg) and the gravity (m/s/s) of the the planet you are on. For earth, this rounds to -9.8 m/s/s nearly everywhere on the planet.</h5>
                <p>&nbsp;</p>
                <p><img src="images/friction01.gif" width="101" height="33" alt=""/></p>
      			<h5>Equation 2: Static and dynamic friction (F) equals the product of a coefficient of friction (&mu;) and the normal force (N).</h5>
                <p>&nbsp;</p>
                <p><img src="images/friction02.gif" width="108" height="69" alt=""/></p>
      			<h5>Equation 3: Rolling friction (F) equals the product of a coefficient of friction (&mu;) and weight (W) divided by radius of a cylinder (r).</h5>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                
                <h3>Related Topics</h3>
                <h5>Unit conversion</h5>
                <h5>Throughout this course, you will be required to convert many quantities into   <em><span lang="fr" xml:lang="fr">le Système international d'unités</span></em> (SI unit system).</h5>
                <h5><a href="units.html" class="LNKCrosslink"><strong>CLICK HERE</strong></a> for a discussion on what units to use and how to perform correct conversions.</h5>
                <h3>Practice
  <!-- end #sidebar1 -->
</h3>

                <!--Problem 1-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">At the time a basketball player makes a move, the vertical ground reaction force is
                            <input class="inputBox" id="txt_Force" type="text" value="600" />&nbsp;N. &nbsp;What is the maximum amount of friction that could occur before he would slip? What will the friction be after he begins to slip? The coefficient of static friction is 0.65. The coefficient of dynamic friction is 0.61.</div>
                        <br />
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve1">Solve</button>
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
                                        <div class="problemText">Force before slipping (N): </div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer1" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Slipping force (N):</div>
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
                                <p> The friction formula (F = μN) is used for this problem. The coefficient of static friction is used to tell how much force is required to start an object moving. The coefficient of dynamic friction is used to tell how much friction is there when the object is slipping. </p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 2-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">During a long jump takeoff, someone pushes with
                            <input class="inputBox" id="txt_ResForce" type="text" value="3500" />&nbsp;N&nbsp;at an angle of
                            <input class="inputBox" id="txt_Angle" type="text" value="40" />&nbsp;°. What are the vertical and horizontal components of this force?</div>
                        <br />
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve2">Solve</button>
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
                                        <div class="problemText">Horz Force (N): </div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer3" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Vert Force (N):</div>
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
                                <p>Sine and cosine formulas can be used to determine the horizontal and vertical components from the resultant given in the problem</p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 3-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">During a sprint start, someone pushes with
                            <input class="inputBox" id="txt_hForce" type="text" value="1200" />N of horizontal force and
                            <input class="inputBox" id="txt_vForce" type="text" value="1600" />N of vertical force. What is the resultant of this push?</div>
                        <br />
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve3">Solve</button>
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
                                        <div class="problemText">Magnitude (N): </div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer5" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Direction (deg):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer6" type="text" />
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
                                <p>The Pythagorean Theorum and inverse tangent function will help solve these problems.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 4-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">A
                            <input class="inputBox" id="txt_mass" type="text" value="65" />-kg skier is gliding down a
                            <input class="inputBox" id="txt_slope" type="text" value="20" />-deg slope. What will the normal force be? What will the downhill component of gravity be?</div>
                        <br />
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve4">Solve</button>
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
                                        <div class="problemText">Normal Force (N): </div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer7" type="text" />
                                    </td>
                                </tr>
                                <!--Answer 2-->
                                <tr>
                                    <td align="right">
                                        <div class="problemText">Downhill Component of Gravity (N):</div>
                                    </td>
                                    <td>
                                        <input class="answerBox" id="txt_Answer8" type="text" />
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
                                <p>Consider the body weight as a resultant of two components (normal force and downhill force). &nbsp;The angle of this created triangle will have an angle of the slope and a hypotenuse equal to body weight. &nbsp;With that information, you can use sine and cosine functions to solve for the two components.</p>
                            </div>
                        </div>
                    </div>
                    <br />
                <div class="cqProblem">
                    <div class="main">
                        <div class="cqpanel">
                            <div id="cqtitle">
                                <h3>Concepts</h3>
                            </div>
                            <hr>
                            <h5><div id="quiz"></div></h5>
                            <div class="cqbutton" id="next"><a href="#"><font color="D8F2F0">Next</font></a>
                            </div>
                            <div class="cqbutton" id="prev"><a href="#"><font color="D8F2F0">Prev</font></a>
                            </div>
                            <div class="cqbutton" id="start"> <a href="#"><font color="D8F2F0">Start Over</font></a>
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
    <script type="text/javascript" src="js/quizforces.js"></script>
    <script>w3.includeHTML();</script>

</body>

</html>