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

    <title>Linear Kinetics</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/problinearkinetics.js"></script>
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
</head>

<body>
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Chapter 4: Linear Kinetics</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1> Chapter 4: Linear Kinetics</h1>
        <h2>Objectives</h2>
                <ul>
                    <li>Describe Newton's laws of motion</li>
                    <li>Describe when momentum will be conserved</li>
                    <li>Use the coefficient of restitution equations to determine how much momentum will be conserved during a collision</li>
                </ul>

                
                <h2>Introduction</h2>
    
		<div id="content01"></div>
		
		        <p>Sir Isaac Newton was a physicist and mathematician who is often considered the "founder" of modern mechanics.&nbsp; Throughout this linear <span class="Definitions">kinetics</span> chapter, we will discuss <span class="Definitions">Newton's laws of motion</span> as they apply to the human body.</p>
<p>&nbsp;</p>
                <h2>The study of forces that cause or tend to cause motion</h2>
                <p>What causes motion?</p>
                <p>A force must be applied to an object in order for it to move.&nbsp; Newton's first law states: </p>
                <blockquote><em>"Every body continues in its state of rest, or of uniform motion in a straight line, unless it is compelled to change that state by forces impressed upon it."</em>
                </blockquote> In other words, an object at rest stays at rest unless acted upon by an outside force. Likewise, an object in motion stays in motion in a straight line unless acted upon by an outside force.
                <p>This is also known as the "Law of Inertia".&nbsp; What is inertia?&nbsp; Inertia is the property of an object to resist changes in motion.</p>
                <p>It may be difficult to apply this concept to situations on earth, since the force of gravity must always be considered.&nbsp; However, the law of inertia can easily be applied to the horizontal component of motion.&nbsp; Think back to the study of projectile motion. Since gravity only works vertically, horizontal velocity is unchanged throughout a projectile's motion, unless the projectile comes into contact with another object or air resistance becomes meaningful enough.</p>
                <p>To describe this mathematically, we can say that v<sub>h</sub> is constant when F<sub>h</sub> = 0.&nbsp; However, since this law applies to motion in any direction, we can generalize and say that v<sub>v</sub> = constant when F<sub>v</sub> = 0.&nbsp; </p>

                <p>It is important to note, therefore, that a state of equilibrium (F<sub>resultant</sub> = 0) does not necessarily mean that there is no motion.&nbsp;It just means there is not change in motion. Some other examples of constant motion when the resultant force is zero include:</p>

                <ol start="1" style="list-style-type: decimal;">
                    <li>A gliding skater or hockey puck (very small amounts of friction)</li>
                    <li>Lifting a dumbell <strong>at a constant velocity</strong> (here the lifting force equals the force of gravity providing a resultant force of zero).</li>
                </ol>
                <p>Newton's first law of motion is closely connected with momentum. <span class="Definitions">Linear momentum</span> is determined by an object's mass and the velocity at which it is traveling (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="Momentum equals mass times velocity" src="images/momentum.gif" /></span>
                    </a>
                    </span>).</p>
                <p>Pretty simple, right?&nbsp; However, when we think about activities like impact sports, momentum becomes very complex. Let's examine how much momentum a hockey player has if he weighs 116 kg and is moving at 10 m/s?&nbsp; Answer: 1160 kg-m/s.</p>
                <p>What happens if this hockey player runs into another player?&nbsp; The Law of Conservation of Momentum states that if the net external force acting on a system (one or more objects, where each object's mass stays constant) equals zero (F<sub>resultant</sub> = 0), the total system momentum is conserved.&nbsp; This means that velocity may be transferred from one object to the other.&nbsp; Whether it does or not depends on the colliding objects, the type of collision, and the objects' velocities.</p>
                <p>Collisions are either elastic, inelastic or partly elastic.&nbsp; During <span class="Definitions">elastic collisions</span>, objects bounce off of each other with the total momentum being conserved.&nbsp;In this type of collision, one object may gain momentum while the other loses momentum or both objects might keep the same momentum. During a perfectly <span class="Definitions">inelastic collision</span>, the objects collide and then stay together.</p>
                <p>To calculate changes in velocity after a collision where total momentum is conserved, we can use <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="Initial momentum equals final momentum in perfectly elastice collisions" src="images/momentum transfer.gif" /></span>
                    </a>
                    </span> &amp; <span class="Figures">Figure 1</span>. In this equation, it is very important to choose a direction as positive and stay consistent throughout the situation. This transfer of momentum is fairly easy to calculate in a 1-dimensional situation like a billiard ball hitting another billiard ball straight on. When the situation becomes 2 or 3-dimensional, then the calculations must be done using orthogonal components simultaneously. Sometimes an object that is not moving has all of the momentum of another object transferred into it. In this case, m<sub>2</sub>u<sub>2</sub> and m<sub>1</sub>v<sub>1</sub> can be removed from <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="Coefficient of restitusion equals final velocity of object 2 minus final velocity of object 1 divided by the initial velocity of object 1 minus the initial velocity of object 2" src="images/restitution2.gif"/></span>
                    </a>
                    </span> since the velocities in those terms are zero.</p>
                <div style="float: left; width: 565px; padding-bottom: 15px; padding-right: 15px; margin-top: -13px;">

                    <p>
						<div class="iframe-container">
                        <iframe src="https://www.youtube-nocookie.com/embed/7hKEQ23PExE?rel=0" frameborder="0" allowfullscreen></iframe>
					</div>
                    </p>
                    <p class="chapterCaption"><strong>Figure 1</strong>: Momentum before and after a collision of two objects based upon the mass and initial (u<sub>ball</sub> and u<sub>bat</sub>) and final (v<sub>ball</sub> and v<sub>bat</sub>) velocities.</p>
                </div>
                <p>Why do we really care about collisions anyway?&nbsp; Think about different sporting activities… collisions are a part of many athletic endeavors.&nbsp; When playing football, players hit each other.&nbsp; When playing golf, the club hits the ball.&nbsp; When playing tennis, the racket hits the ball.&nbsp; The characteristics of the collision are important in determining what happens after impact – what happens to the football players or where the ball goes.</p>

                <p>Sports collisions generally occur over very short durations and involve relatively high forces.&nbsp; Most often, one or both objects undergo a large change in velocity.&nbsp; Think of hitting a golf ball as an example – the club and the ball are only in contact for a very short period of time.&nbsp; Large forces are used to drive the golf ball as far as possible.&nbsp; The golf ball then changes from a velocity of 0 (sitting on the tee) to a high velocity as it leaves the ground.&nbsp; As the ball is hit by the club, the ball deforms (changes shape) and then returns to its original shape through a process known as restitution (<span class="Examples">Example 1</span>).</p>


                <div style="float: left; width: 580px; padding-bottom: 15px; padding-right: 15px; margin-top: -13px;">

                    <p>
                        <object id="EdgeID1" name="EdgeID1" type="text/html" width="400" height="225" data="edge/golfhit1.html"></object>
                    </p>

                    <p class="chapterCaption"><strong>Example 1:</strong> Deformation of a golf ball upon impact with the club. Notice how the ball becomes elliptical due to the impact. </p>
                </div>

                The <span class="Definitions">coefficient of restitution</span> (<em>e</em>) is a value that helps quantify the elasticity of an impact, by creating a ratio of relative velocities of the colliding objects before and after impact.&nbsp; Specifically, it tells the ratio of kinetic energy that is preserved around a collision (the rest is given off as heat). <em>e</em> ranges between 0 (a perfectly inelastic collision) and 1 (a perfectly elastic collision) (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="Coefficient of restitusion equals final velocity of object 2 minus final velocity of object 1 divided by the initial velocity of object 1 minus the initial velocity of object 2" src="images/restitution2.gif" /></span>
                </a>
                </span>). It is important to realize that the coefficient of restitution is based upon the properties of the two objects colliding. A single object does not have a coefficient of restitution.
                <p>When an object dropped with an initial velocity of zero, the coefficient of restitution can be calculated using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="Coefficient of resitution equal the square root of bounce height divided by drop height" src="images/restitution1.gif" /></span>
                    </a>
                    </span>. This is measured by dropping a ball from a known height, then measuring the height it bounces to.&nbsp;Thinking about different objects, it becomes apparent which collisions can be classified as more elastic or more inelastic collisions.&nbsp; What happens when you drop a softball on the floor vs. when you drop a basketball?&nbsp; Which would have a higher coefficient of restitution?</p>
                <p>In order to standardize performance in some sports, equipment companies often pre-determine coefficient of restitution limits in sports.&nbsp; For example, the USGA says that the coefficient of restitution for golf clubs contacting golf balls must be 0.78 or less.</p>
                <p>The coefficient of restitution has no unit since it is calculated as a ratio of velocities.</p>
                <p><span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="Initial momentum equals final momentum in perfectly elastice collisions" src="images/momentum transfer.gif" /></span>
                    </a>
                    </span> can be used with partly elastic collisions by performing substitution from <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="Coefficient of restitusion equals final velocity of object 2 minus final velocity of object 1 divided by the initial velocity of object 1 minus the initial velocity of object 2" src="images/restitution2.gif" /></span>
                    </a>
                    </span> (<span class="Examples">Example 2</span>). This modification of <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="Initial momentum equals final momentum in perfectly elastice collisions" src="images/momentum transfer.gif" /></span>
                    </a>
                    </span> accounts for the coefficient of restitution between the two objects.</p>
                <p>Remember that the coefficient is based upon the properties of the two objects not upon the velocity of impact. So, the coefficient will not vary based upon the drop height used. However, if the impact is so forceful, that the properties of one or both objects change, then the coefficient may be different.</p>
                <p>
				<div class="mathjax">
				<div class="mathjax">
				\begin{flalign*}
				&\large  e = \frac{v_2-v_1}{u_1-u_2} & \\
				&\large  v_2 = e(u_1-u_2)+v_1 & \\
				&\large  m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 & \\
				&\large  m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2[e(u_1-u_2) + v_1] & \\
				\end{flalign*}
</div>
				</div>
                </p>
                <p class="chapterCaption"><strong>Example 2</strong>: Derivation of the transfer of momentum equation for partly elastic collisions.</p>
                <h1>Newton's Second Law</h1>
                <blockquote><em>"The change of motion of an object is proportional to the force impressed; and is made in the direction of the straight line in which the force is impressed."</em>
                </blockquote> This law is represented by the familiar equation F = ma.&nbsp; This law illustrates the cause and effect relationship of force and motion.&nbsp; Force causes motion.&nbsp; Additionally, Newton's second law tells us that the acceleration of the object is proportional to the amount of force that caused it and inversely proportional to the mass of the object.&nbsp; This acceleration will be in the same direction as the force.&nbsp; Think of pushing a shopping cart.&nbsp; As you fill the cart (increase the mass), you have to apply more force to get the cart to move (or accelerate).&nbsp;
                <p>Now let's examine another relationship that can be derived from Newton's Second Law. Imagine how much force would be placed on a high jumper if he landed on concrete, rather than a mat.&nbsp; Why does the mat make impact more comfortable?&nbsp; </p>
                <p>The high jumper is falling with a certain amount of momentum (based on his mass and the height from which he is falling, which determines his velocity at the beginning of impact). By manipulating the equation for Newton's Second Law, we can derive the impulse-momentum relationship (Example 3).</p>
                <div style="float: left; padding-bottom: 15px; padding-right: 15px; width: 180px;">
                    <p>
				<div class="mathjax">
				\begin{flalign*}
				&\large  F=ma & \\
				&\large  F = m \frac{\Delta v}{\Delta t} & \\
				&\large  F\Delta t = m \Delta v & \\
				\end{flalign*}
</div>
                    </p>
                    <p class="chapterCaption"><strong>Example 3</strong>: Derivation of the impulse-momentum equation.</p>
                </div>
                <p>When the high jumper falls onto a mat, the momentum gathered through the fall is dissipated over a longer period of time (as the mat deforms), which means that the high jumper lands with less force.&nbsp; Alternatively, landing on concrete decreases the amount of time over which the momentum is dissipated and the amount of force felt by the jumper is greater.</p>
                <p>Another example of this is illustrated by the instruction often given to baseball batters to "follow through" with the bat after they hit the ball.&nbsp; As a batter hits the ball, he applies a force to the ball.&nbsp; If he can apply that force over a longer period of time, the ball will leave the bat with more momentum.&nbsp; Following through with the swing keeps the bat in contact with the ball for slightly longer than if he just made contact with the ball and immediately dropped the bat.</p>
                <p>This quantity of the average net force applied over a period of time (F*t) is known as Impulse.&nbsp; We can produce the same change in momentum (or velocity) in different ways, using the same <span class="Definitions">impulse</span>.&nbsp;A large amount of force over a short period of time, or a small amount of force over a long period of time can produce an equal change in momentum. In most sporting activities, a large force for a short amount of time is optimal. However, this requires a more powerful athlete. <span class="Figures">Figure 2</span> represent the same impulse, and thus, the same amount of change in momentum with the forces being applied for different amounts of time (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 4<span><img alt="Force times change in time equals mass times change in velocity" src="images/impulse.gif" /></span>
                    </a>
                    </span>)(<span class="Examples">Video 1</span>). It is important to remember that the F in Equation 4 represents the average resultant external force for the time &Delta;t. The outcome is a change in momentum. Realize here that it is a change in momentum, so any momentum there prior to the impulse should be accounted for if a final momentum or velocity is desired.</p>
                <p><img alt="Example graph of equal impulses. One rectangle is 30N high and 0.2s wide. The other is 10N high and 0.6s wide." width="424" height="auto" style="max-width: 100%;" src="images/impulse graph.gif" />
                </p>
                <p class="chapterCaption"><strong>Figure 2</strong>: Forces of different magnitudes applied for different amounts of time can have the same impulse.</p>
                <p class="chapterCaption">&nbsp;</p>

			<div class="iframe-container">
                <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5099128333001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
			</div>
                <br />
                <span class="chapterCaption"><strong>Video 1</strong>: Forces of different magnitudes applied for different amounts of time can have the same impulse.</span>
                <p>&nbsp;</p>




                <blockquote><em>"To every action there is always opposed an equal reaction: or the mutual actions of two bodies upon each other are always equal and directed to contrary parts."</em>
                </blockquote>
                <p>This law is often described as "action-reaction".&nbsp;This states that when an object exerts a force on another object, the second object exerts an equal (in magnitude) and opposite (in direction) force back on the original object.&nbsp; This law is particularly important when considering human locomotion.&nbsp; </p>
                <p>As a human pushes (down and back) on the ground to initiate forward walking, the ground applies an equal and opposite force to the body.&nbsp; This force is what propels us forward.</p>

                <p>Newton stated that all objects in the universe are attracted to each other by some gravitational force.&nbsp;This force is related to the distance between the objects, the universal gravitational constant, and the masses of the two objects (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 5<span><img alt="Force of Gravity equals gravitational coefficient times the product of the two masses divided by the square of the distance between their masses" src="images/universal gravity equation.gif" /></span>
                    </a>
                    </span>).&nbsp;The universal gravitational constant is 6.67x10<sup>-11</sup> N×m<sup>2</sup>/kg<sup>2</sup>.&nbsp;Since the gravitational force is based on masses, the attraction between two small objects (such as people, or a person and a football) is very small.&nbsp; However, Earth has an enormous mass.&nbsp; Therefore, the gravitational force between the Earth and any object on it will be large.&nbsp; If you calculate the gravitational force between you and the earth by plugging in your mass and the mass of the earth (5.98x10<sup>24</sup>kg), you will get a result equal to your body weight.&nbsp; Coincidence?&nbsp; I think not!&nbsp; Remember, your body weight is related to gravity.&nbsp; Your mass is the same, no matter what planet you're on, but your body weight changes based on the gravitational constant for that planet.</p>
                    
                    <p><strong>Example problem</strong>:&nbsp; Calculate the gravitational force between a gymnast weighing 45 kg and the earth (5.98x10<sup>24</sup>kg).&nbsp; The radius of the earth is 6.37 x 10<sup>6</sup>m.&nbsp; </p>

                    <p>Answer: 442N (99 lbs)</p>

                    <p>Many of the terms of this equation are constant during situations that biomechanics examine.&nbsp; These include G (the gravitational constant), m<sub>2</sub> (the mass of the earth), and r (the distance between the center of mass of the earth and center of mass the object/person we're studying).&nbsp; If we introduce g (acceleration due to gravity), we can derive the equation for weight (W = mg) from the equation for the law of gravitation (<span class="Figures">Figure 3</span>).</p>
                    <table><tr><td><div class="mathjax">
							  \begin{flalign*}
  \large & F_G = \frac{\colorbox{yellow}{$Gm_1$} m_2}{\colorbox{yellow}{$r^{2}$}} \\
  \large & \frac{Gm_1}{r^{2}} = -9.8\frac{m}{s^{2}} \\
  \end{flalign*}
							</div></td>
						
						<td><p class="chapterCaption">
                            <strong> Figure 3</strong>: The <span class="Definitions">Law of Universal Gravitation</span>. When the universal gravitational constant, the mass of the earth, and the radius of the earth are entered into this equation and calculated, the result is -9.8 m/s<sup>2</sup>. The gravitational acceleration for any planet can be determined in this way when the mass and radius of the planet are known. The earth is not a perfect sphere and has different densities throughout. That is why gravity varies between locations on earth.
                        </p></td></tr></table>

							


                        


                    <p>&nbsp;</p>

                    <p>Since gravity depends upon the radius of the planet and planets are not spheres of constant density, the exact value of "g" for earth varies with latitude and elevation. This <a href="gravity.html"><b>demonstration</b></a> allows to you enter locations on earth to find the acceleration of gravity to the thousandth of a m/s<sup>2</sup>.</p>

                    <p>Newton's Laws of Motion provide an explanation for the causes of motion.&nbsp; Newton's first law states that objects do not move (or stop moving) unless acted on by a net external force.&nbsp; The conservation of momentum principle is based on this law.&nbsp; Newton's second law states that, in the presence of a net external force, an object will accelerate in the direction of the force at an acceleration inversely proportional to its mass.&nbsp; This relationship can also be studied using the impulse-momentum equation.&nbsp; Newton's third law states that forces occur in pairs – every action has an equal and opposite reaction.&nbsp; Newton's law of gravitation helps us understand the force of gravity.</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>

            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                <h2>Equations</h2>
                <p><div class="mathjax">
				\begin{flalign*}
			&\large L=mv &
			\end{flalign*}
</div></p>
                <h5>Equation 1: Linear momentum (L) equals the product of mass (m) and velocity (v).</h5>
                <p>&nbsp;</p>
                <p><div class="mathjax">
				\begin{flalign*}
			&\large m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 &
			\end{flalign*}
</div></p>
                <h5>Equation 2: Elastic collisions. The masses of the two objects are represented by m<sub>1</sub> and m<sub>2</sub>. The initial velocities are u<sub>1</sub> and u<sub>2</sub>. The final velocities are v<sub>1</sub> and v<sub>2</sub></h5>
                <p>&nbsp;</p>
                <p>
					<div class="mathjax">
				\begin{flalign*}
			&\large e = \frac{v_2-v_1}{u_1-u_2} &
			\end{flalign*}
</div>
                </p>
                <h5>Equation 3: Coefficient of restitution as a ratio between velocities of two objects. u<sub>1</sub>, u<sub>2</sub>, v<sub>1</sub>, and v<sub>2</sub> are defined as in Equation 2. The coefficient of restitution has no unit.</h5>
                <p>&nbsp;</p>
                <p>
					<div class="mathjax">
				\begin{flalign*}
			&\large e = \sqrt{\frac{h_b}{h_d}} &
			\end{flalign*}
</div>
                </p>
                <h5>Equation 4: Coefficient of restitution for bouncing a ball off the ground. h<sub>b</sub> is the bounce height. h<sub>d</sub> is the drop height.</h5>
                <p>&nbsp;</p>
                <p>
					<div class="mathjax">
				\begin{flalign*}
			&\large F\Delta t = m \Delta v &
			\end{flalign*}
</div>
                </p>
                <h5>Equation 5: The impulse-momentum equation. F represents the average resultant external force. &Delta;t is the amount of time of force application. F&Delta;t is the impulse. m represents the mass of the object receiving the impulse and &Delta;v is the change in velocity of the object receving the impulse.</h5>
                <p>&nbsp;</p>
                <p>
					<div class="mathjax">
				\begin{flalign*}
			&\large F_G = \frac{Gm_1 m_2}{r^{2}} &
			\end{flalign*}
</div>
                </p>
                <h5>Equation 6: Law of Universal Gravitation.</h5>
                <p>&nbsp;</p>
                <p>&nbsp;</p>

                <h2>Practice</h2>
                    <!--Problem 1-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">A ball is dropped vertically from a height of
                                <input class="inputBox" id="txt_drop" type="text" value="2.1" /> m and rebounds to a height of
                                <input class="inputBox" id="txt_bounce" type="text" value="1.3" /> m. What is the coefficient of restitution for the ball with that surface?</div>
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
                                            <div class="problemText">Coef of Restitution:</div>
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
                                    <p>Use the coefficient of restitution formula that uses bounce height and drop height. Common mistakes include forgetting about the square root or putting the bounce height on the top.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                    <!--Problem 2-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">A
                                <input class="inputBox" id="txt_Player1" type="text" value="189" /> lb hockey player is skating at
                                <input class="inputBox" id="txt_Vel1" type="text" value="7.2" />m/s. Does a
                                <input class="inputBox" id="txt_Player2" type="text" value="157" />-lb player moving
                                <input class="inputBox" id="txt_Vel2" type="text" value="8.1" /> m/s in the opposite direction have enough momentum to stop him?</div>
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
                                            <div class="problemText">Player 1 (kg m/s):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer3" type="text" />
                                        </td>
                                    </tr>
                                    <!--Answer 2-->
                                    <tr>
                                        <td align="right">
                                            <div class="problemText">Player 2 (kg m/s):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer4" type="text" />
                                        </td>
                                    </tr>
                                    <!--Answer 3-->
                                    <tr>
                                        <td align="right">
                                            <div class="problemText">Enough Momentum:</div>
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
                                    <p>First, determine the mass in kilograms from the weight in pounds. then, use the linear momentum equation to find which player has more momentum.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                    <!--Problem 3-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">A
                                <input class="inputBox" id="txt_Weight" type="text" value="165" />-lb student lands from a vertical jump and immediately jumps vertically again. The average ground reaction force is
                                <input class="inputBox" id="txt_Force" type="text" value="1735" /> N which is applied for
                                <input class="inputBox" id="txt_Time" type="text" value="0.33" /> s. He was moving
                                <input class="inputBox" id="txt_InitVel" type="text" value="1.2" /> m/s downwards when he first contacted the ground. What will his velocity be at takeoff? What will be his jump height?</div>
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
                                            <div class="problemText">Takeoff Vel (m/s):</div>
                                        </td>
                                        <td>
                                            <input class="answerBox" id="txt_Answer6" type="text" />
                                        </td>
                                    </tr>
                                    <!--Answer 2-->
                                    <tr>
                                        <td align="right">
                                            <div class="problemText">Jump Height (m):</div>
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
                                    <p>Make sure you determine the resultant force in Newtons before using the impulse/momentum equation (ground reaction force combined with body weight). After finding the change in vertical velocity and combining that with the initial velocity, use the maximum height equation to calculate jump height.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                    <!--Problem 4-->
                    <div class="practiceProblem">
                        <div class="main">
                            <div class="problemText">A baseball is pitched at
                                <input class="inputBox" id="txt_u1" type="text" value="42" /> m/s. The bat is moving
                                <input class="inputBox" id="txt_u2" type="text" value="40" /> m/s in exactly the opposite direction to the ball immediately before the impact. After the impact, the bat is slowed to
                                <input class="inputBox" id="txt_v2" type="text" value="38" /> m/s while the ball is moving at
                                <input class="inputBox" id="txt_v1" type="text" value="60" /> m/s in the direction the bat was swinging. What is the coefficient of restitution?</div>
                            <br />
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
                                <tbody>
                                    <!--Answer 1-->
                                    <tr>
                                        <td align="right">
                                            <div class="problemText">Coef of Rest:</div>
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
                                    <p>Stay consistent with positive and negative directions and which objects you call 1 and 2.</p>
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
    <script type="text/javascript" src="js/quizlinearkinetics.js"></script>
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter04intro", true);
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