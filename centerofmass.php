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

    <title>Torques &amp; Center of Mass</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probcenterofmass.js"></script>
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
		<p>Chapter 6: Torques &amp; Center of Mass</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1> Chapter 6: Torques &amp; Center of Mass</h1>
        <h2>Objectives</h2>
                <ul>
                    <li>Define torque</li>
                    <li>Demonstrate the three types of lever systems.</li>
                    <li>Show how mechanical advantage provides either a speed or strength advantage.</li>
                    <li>Determine where center of mass location is with different body positions</li>
                    <li>Show how center of mass travels relative to the ground and the body during flight</li>
                </ul>

                
		

		
		<p>&nbsp;</p><h2>Introduction</h2>
		
                <div id="content01"></div>
		
		<p>&nbsp;</p><h2>Torques</h2>
                <p>A <span class="Definitions">torque</span> is created when a force is applied at some distance from an axis (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="" src="images/torque.gif" /></span></a>
                    </span>). The perpendicular distance in this equation is often referred to as a <span class="Definitions">moment arm</span> (<span class="Examples">Video 1</span>).</p>

				<div class="iframe-container">
                	<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5071350797001" allowfullscreen webkitallowfullscreen mozallowfullscreen width="720" height="480"></iframe>
				</div><br />

                <strong>Video 1:</strong> Torques and balance in gymnastics.

                
		<p>&nbsp;</p><h2>Lever Systems</h2>
                <p><span class="Definitions">1st Class</span><span class="GroupQuestion">:</span> A first class lever has the fulcrum (axis of rotation) in between the effort and resistance forces.</p>
		<iframe src="https://byu.hosted.panopto.com/Panopto/Pages/Embed.aspx?id=078cc2e9-7fd0-4906-bd8f-ab1e00fe20d3&v=1" width="720" height="405" style="padding: 0px; border: 1px solid #464646;" frameborder="0" allowfullscreen allow="autoplay"></iframe>
                <p><span class="Definitions">2nd Class</span><span class="GroupQuestion">:</span> A second class lever has the resistance force in between the fulcrum and effort force.</p>
		<iframe src="https://byu.hosted.panopto.com/Panopto/Pages/Embed.aspx?id=37ae03c0-e609-4151-ab65-ab1e00fe41af&v=1" width="720" height="405" style="padding: 0px; border: 1px solid #464646;" frameborder="0" allowfullscreen allow="autoplay"></iframe>
                <p><span class="Definitions">3rd Class</span><span class="GroupQuestion">:</span> A third class lever has the effort force in between the fulcrum and resistance force. (<span class="Examples">Example 1</span>)</p>
		<iframe src="https://byu.hosted.panopto.com/Panopto/Pages/Embed.aspx?id=4e83590f-22cb-41ae-b6c9-ab1e00fe5014&v=1" width="720" height="405" style="padding: 0px; border: 1px solid #464646;" frameborder="0" allowfullscreen allow="autoplay"></iframe>

		
                <p class="twoColFixLtHdr">&nbsp;</p>
                
		<p>&nbsp;</p><h2>Mechanical Advantage</h2>
                <p>When the ratio of <span class="Definitions">effort arm</span> to <span class="Definitions">resistance arm</span> (<span class="Figures">Figure 1</span>) is not equal to 1, there will be either a strength or speed advantage. In <span class="Figures">Figure 1</span>, the giraffe (creating the effort) is trying to lift the elephant.</p>
                <p><img src="images/levers.gif" width="396" class="img-responsive" alt=""/></p>
                <p><strong>Figure 1</strong>: Definitions of effort arm and resistance arm.</p>
                <p>&nbsp;</p>
                <p>The effort arm is the person or object generating force to work against some resistance force. This is often obvious, but in some cases must be referenced. For example, two wrestlers are both generating forces. In this case, you must decide which wrestler you will be referencing from. In <span class="Figures">Figure 1</span>, I chose the giraffe to be the one generating the effort force trying to lift the elephant.</p>
                <p>Whenever a lever system is in place, the resistance and effort forces will both generate torques around the fulcrum.</p>
               
		<p>&nbsp;</p><h2>Levers in the Body</h2>
                <p>All three types of lever systems are seen in the human body (<span class="Figures">Figure 2</span>). However, since the effort arm (distance from the joint axis to the line of force of the muscle) is relatively short, it is most common to see third class levers. Third class levers will always have a shorter effort arm than resistance arm. This will create a mechanical advantage geared more towards speed and range of motion rather than strength. Since the muscle/tendon line always runs relatively close to joint centers, it is most common to have a small mechanical advantage. However, we can position our body relative to the resistance force to modify the mechanical advantage to shift more towards strength or speed.</p>
                <table>
                    <tr>
                        <td><img src="images/first class.jpg" width="300" class="img-responsive" alt=""/></td>
                    </tr>
                    <tr>
						<td><img src="images/second class.jpg" width="183" class="img-responsive" alt=""/></td>
                    </tr>
                    <tr>
                        <td><img src="images/thrid class.jpg" width="300" class="img-responsive" alt=""/></td>
                        <td><strong>Figures 2a, 2b, 2c:</strong> First, second, and third class levers in the body. The green circle represents the joint axis (fulcrum). The green arrow is the effort force. The red arrow is the resistance force.</td>
                    </tr>
                </table>
                <p>Notice how the elbow is in two of these figures, but are working as different lever types. The effort force around a joint and the resistance force can both change directions. So, a joint cannot be described as always being a certain lever type. Most joints can actually be any of the three lever types.</p>
                <p>When the effort arm is longer than the resistance arm, it is possible to generate very large resistance forces. However, the speed of movement of whatever is causing the resistance is compromised. The ratio of effort arm to resistance arm is called mechanical advantage (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="" src="images/mech adv.gif" /></span></a></span>). In the human body, most situations provide a mechanical advantage less than 1. This leads to a sacrifice of the ability to work against large resistance forces, but improves the speeds of movement and ranges of motion. </p>
                
		<p>&nbsp;</p><h2>Center of Mass</h2>
                <p>When a gymnast completes a dismount, the center of mass follows a fixed path even when body positioning changes (<span class="Examples">Example 1</span>).</p>
                <!–– Side Leap Video --!>
                <div class="iframe-container">
					<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/brAgjRhojP4?rel=0&amp;showinfo=0" frameborder="0" allowfullscreen></iframe>
				</div>
                <p><strong>Example 1</strong>: The path of the center of mass during flight is fixed by projectile motion equations. Body positioning can change which leads to center of mass changes relative to the body, but not relative to the ground.</p>
                <p>&nbsp;</p>
                <p>Calculating the center of mass of any given object is completed by balancing the torques around the center of mass. Step through the following <span class="Examples">Example 2</span>.</p>
                <object id="EdgeID1" name="EdgeID1" type="text/html" width="400" height="330" data="edge/cmfulcrum.html"></object>
                <p><strong>Example 2</strong>: Calculating center of mass of a system of weights.</p>
                <p>&nbsp;</p>
                <p>Calculating the center of mass in the body requires knowing how someones mass is distributed throughout their body. Look through the following <a href="../exsc362/edge/High-Jump/HTML/waterjump.html" class="LNKCrosslink">Example 3</a>.  Notice how if you make an intentional mistake on the hand, that changes the end result much more than if you make an intentional mistake on the trunk.  Make sure you click "Calculate Center of Mass" after each change.</p>
               
		<p>&nbsp;</p><h2>Body Segment Parameters</h2>
                <p>To determine where the center of mass of the body is, we need to know the masses and positions of each part of the body. Over the past few decades the mass and distribution of mass of each segment in the human body have been estimated for various populations. The following tables comes from <a href="http://www.ncbi.nlm.nih.gov/pubmed/8872282" target="_blank">DeLeva (1996)</a>.</p>
                <div>
                    <table cellpadding="5" border="1" hspace="20">
                        <tbody>
                            <tr>
                                <td colspan="4" style="text-align: center;">
                                    <font style="font-size: 18px;" color="#1f497d"><b>Segment Length Percents (from proximal endpoint)</b></font>
                                </td>
                            </tr>
                            <tr>
                                <th>
                                    <font style="font-size: 16px;">Segment</font>
                                </th>
                                <th>
                                    <font style="font-size: 16px;">Males</font>
                                </th>
                                <th>
                                    <font style="font-size: 16px;">Females</font>
                                </th>
                                <th>
                                    <font style="font-size: 16px;">Endpoints</font>
                                </th>
                            </tr>
                            <tr>
                                <td align="center">Head &amp; Neck</td>
                                <td align="center">50.02</td>
                                <td align="center">48.41</td>
                                <td align="center">Top of Head - C7</td>
                            </tr>
                            <tr>
                                <td align="center">Trunk</td>
                                <td align="center">43.10</td>
                                <td align="center">37.82</td>
                                <td align="center">MidShouler - MidHip</td>
                            </tr>
                            <tr>
                                <td align="center">Upper Arm</td>
                                <td align="center">57.72</td>
                                <td align="center">57.54</td>
                                <td align="center">Shoulder - Elbow</td>
                            </tr>
                            <tr>
                                <td align="center">Forearm</td>
                                <td align="center">45.74</td>
                                <td align="center">45.59</td>
                                <td align="center">Elbow - Wrist</td>
                            </tr>
                            <tr>
                                <td align="center">Hand</td>
                                <td align="center">79.00</td>
                                <td align="center">74.74</td>
                                <td align="center">Wrist - Distal 3rd Metacarpal</td>
                            </tr>
                            <tr>
                                <td align="center">Thigh</td>
                                <td align="center">40.95</td>
                                <td align="center">36.12</td>
                                <td align="center">Hip - Knee</td>
                            </tr>
                            <tr>
                                <td align="center">Shank</td>
                                <td align="center">43.95</td>
                                <td align="center">43.52</td>
                                <td align="center">Knee - Ankle</td>
                            </tr>
                            <tr>
                                <td align="center">Foot</td>
                                <td align="center">44.15</td>
                                <td align="center">40.14</td>
                                <td align="center">Heel - Toe</td>
                            </tr>
                        </tbody>
                    </table>
                    <br />
                    <br />
                    <table cellpadding="5" border="1">
                        <tbody>
                            <tr>
                                <th colspan="3" style="text-align: center;">
                                    <font style="font-size: 18px;">Segment Mass Percents</font>
                                </th>
                            </tr>
                            <tr>
                                <th>
                                    <font style="font-size: 16px;">Segment</font>
                                </th>
                                <th>
                                    <font style="font-size: 16px;">Males</font>
                                </th>
                                <th>
                                    <font style="font-size: 16px;">Females</font>
                                </th>
                            </tr>
                            <tr>
                                <td align="center">Head &amp; Neck</td>
                                <td align="center">6.94</td>
                                <td align="center">6.68</td>
                            </tr>
                            <tr>
                                <td align="center">Trunk</td>
                                <td align="center">43.46</td>
                                <td align="center">42.58</td>
                            </tr>
                            <tr>
                                <td align="center">Upper Arm</td>
                                <td align="center">2.71</td>
                                <td align="center">2.55</td>
                            </tr>
                            <tr>
                                <td align="center">Forearm</td>
                                <td align="center">1.62</td>
                                <td align="center">1.38</td>
                            </tr>
                            <tr>
                                <td align="center">Hand</td>
                                <td align="center">0.61</td>
                                <td align="center">0.56</td>
                            </tr>
                            <tr>
                                <td align="center">Thigh</td>
                                <td align="center">14.16</td>
                                <td align="center">14.78</td>
                            </tr>
                            <tr>
                                <td align="center">Shank</td>
                                <td align="center">4.33</td>
                                <td align="center">4.81</td>
                            </tr>
                            <tr>
                                <td align="center">Foot</td>
                                <td align="center">1.37</td>
                                <td align="center">1.29</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <br />
                <p><img alt="" width="250" height="542" style="float: left; padding-right: 15px; padding-bottom: 15px;" src="images/cofmrunner.jpg" />The segment length percents represent the location of each segment's center of mass. The segment center of masses match with the middle of the weights from <span class="Examples">Example 3</span>. This will be used to determine the distance used in the torque equations that will be needed to calculate the overall center of mass in the body. Usually, the endpoints of segments are found through a motion analysis system. When the endpoints and segment length percents are known, <span class="Figures"><a class="eqthumbnail" href="#thumb">Equations 3 &amp; 4<span><img alt="" src="images/cm segment.gif" /></span></a>
                    </span> will provide the horizontal and vertical positions of the segment center of masses.</p>
                <p>Once the segment center of masses are known, one can use the mass percents to find the overall center of mass. The mass percents match with the magnitudes of the weights from <span class="Examples">Example 3</span>. When segment center of mass location and segment masses are known, the center of mass of the group of segments can be calculated using <span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 5<span><img alt="" src="images/eq cmbody.gif" /></span></a>
                    </span>.</p>
                <p><a href="spreadsheets/cofm runner.xls" class="LNKCrosslink">Click here</a> to see a spreadsheet and description of how the center of mass was found on the image of the runner.</p>
                
		<p>&nbsp;</p><h2>Stability</h2>
                <p>Center of mass height, the size of the base of support, and weight all affect stability. However, the definition of stability used changes how weight affects stability. Some define stability as &quot;The ability to return to equilibrium after being displaced.&quot; While others define it as &quot;The ability to maintain equilibrium&quot;. For both of these definitions, a lower center of mass height and a larger base of support will help someone become more stable since a smaller torque on the body will be required. However, a larger weight is harder to put out of equilibrium, but will also make it harder to return to equilibrium after being displaced.</p>


                
		<p>&nbsp;</p><h2>Application</h2>
                <p>This water jump <a href="water jump.html" class="LNKCrosslink">Example 3</a> from steeplechase running shows the calculations in the previous section being used. In an event like the steeplechase, we may be interested in the path the center of mass follows as the runner completes the obstacle to help us better understand speed and economy issues with the performance.</p>
                <p>When a dancer jumps (<a href="flash/side leap.swf" class="LNKCrosslink">Example 4</a>), the center of mass follows a very predictable path. The dancer in Example 4 raises the arms and legs during the leap which drops the height of her head while the center of mass is still increasing in height relative to the ground. When gravity is the only meaningful force working on someone, the center of mass trajectory can be plotted using projectile motion equations. However, the body can be repositioned around the center of mass.</p>
                <p>If you just hope to calculate the center of mass of a limb, then just sum the torques around your reference point for each segments center of mass and solve for the total sum of torques as in <span class="Examples">Example 5</span>.</p>
                <img src="images/emma.jpg" width="350" class="img-responsive" hspace="8" align="left" alt=""/>
                           
                                <p>Emma Coburn (American record holder in the 3000m steeplecahse) jumps off the steeplechase barrier with her right leg in the following position from a side view in meters relative to the ground vertically and from the front edge of the barrier horizontally:<br /> Hip (0.84, 1.44)<br /> Knee (0.65, 1.12)<br /> Ankle (0.31, 0.92)<br /> Heel (0.29, 0.95)<br /> Toe (0.25, 0.72)<br /> Where is the center of mass of the leg if the body segment parameters are as follows:</p>
                                <table width="209" border="1">
                                        <tr>
                                            <td style="width: 61px;"><strong>Segment</strong></td>
                                            <td align="center" style="width: 66px;"><strong>Length Percent</strong></td>
                                            <td align="center" style="width: 60px;"><strong>Mass (kg)</strong></td>
                                        </tr>
                                        <tr>
                                            <td>Thigh</td>
                                            <td align="center">43.3</td>
                                            <td align="center">7.05</td>
                                        </tr>
                                        <tr>
                                            <td>Shank</td>
                                            <td align="center">43.4</td>
                                            <td align="center">3.21</td>
                                        </tr>
                                        <tr>
                                            <td>Foot</td>
                                            <td align="center">50.0</td>
                                            <td align="center">0.80</td>
                                        </tr>
                                </table>
                                <p><a href="spreadsheets/cofmleg.xls" class="LNKCrosslink">Solution</a></p>


                <strong>Example 5:</strong> Calculating center of mass for a single limb.
                <p>&nbsp;</p>

                
		<p>&nbsp;</p><h2>Conclusion</h2>
                <p>Understanding how the lever systems work in the human body help one determine the optimal positions for minimizing injury risk while lifting, maximizing speed and power in athletics, and optimizing economy of movement. We also saw in this chapter how to use torques to calculate where the center of mass of the body is. This is very helpful in helping someone maintain stability and optimize performance in strength training and athletics.</p>
                <p>&nbsp;</p>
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
			&\large T = F(\perp d) &
			\end{flalign*}
</div>
				</p>
                <h5>Equation 1: A torque is generated when a force is applied at some distance from an axis of rotation.</h5>
                <p>&nbsp;</p>
                <p><div class="mathjax">
				\begin{flalign*}
			& MA = \frac{Effort Arm}{Resistance Arm} &
			\end{flalign*}
</div></p>
                <h5>Equation 2 :Mechanical Advantage is the ratio of effort to resistance arms.</h5>
                <p>&nbsp;</p>
                <p><div class="mathjax">
				\begin{flalign*}
			& CM_x = \\
			& X_{Prox} + L\%(X_{Dist} - X_{Prox}) \\
			& CM_y = \\
			& Y_{Prox} + L\%(Y_{Dist} - Y_{Prox}) \\
			\end{flalign*}
</div></p>
                <h5>Equations 3 &amp; 4: Determining the locations of the center of mass in a segment of the body. X<sub>Dist</sub> and X<sub>Prox</sub> are the horizontal positions of the distal and proximal ends of the segment.</h5>
                <p>&nbsp;</p>
                    <p>
	
	<div class="mathjax">
				\begin{flalign*}
			& CM_{Body} = \frac{\Sigma(CM_{seg}m_{seg})}{m_{Total}}
			\end{flalign*}
</div>
	</p>
                    <h5>Equation 5: Center of mass of a group of segments. This can be done for the entire body or individual limbs. Weight or mass percents can be substituted in place of the mass of segments since the units of mass, weight, or percents cancel out.</h5>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
               
                <h2>Practice</h2>

                <!--Problem 1-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">
                            <p>The perpendicular distance from the joint center of the ankle to the line of force through the Achilles tendon is <input class="inputBox" id="txt_Force" type="text" value="4.1" /> cm. The ground is pushing on the forefoot at a perpendicular distance to the ankle joint of <input class="inputBox" id="txt_Dist" type="text" value="15.5" /> cm. What is the mechanical advantage of this lever system?</p>
                        </div>
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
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
                                        <div class="problemText">Mech Adv:</div>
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
                                <p>Since the units are the same, just use the formula "Effort Arm/Resistance Arm"</p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 2-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">
                            <p>The elbow is located at <br /> (
                                <input class="inputBox" id="txt_xElbow" type="text" style="width: 30px;" value="15" />, <input class="inputBox" id="txt_yElbow" type="text" style="width: 30px;" value="31" />).<br /> &nbsp;The wrist is located at <br /> (
                                <input class="inputBox" id="txt_xWrist" type="text" style="width: 30px;" value="30" />, <input class="inputBox" id="txt_yWrist" type="text" style="width: 30px;" value="50" />).<br /> Where is the center of mass of the forearm for someone with a segment length percent of 45.74%?</p>
                        </div>
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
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
                                        <div class="problemText">CM:</div>
                                    </td>
                                    <td><input class="answerBox" id="txt_Answer2" type="text" style="width: 90px;" /></td>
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
                                <p>Use the center of mass of segments equation twice for this problem (once for the horizontal numbers and once for the vertical).</p>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <!--Problem 3-->
                <div class="practiceProblem">
                    <div class="main">
                        <div class="problemText">
                            <p>The center of mass of someone's thigh, shank, and foot are located at the following coordinates:<br />
                                <br /> &nbsp;Thigh: (<input class="inputBox" id="txt_xThigh" type="text" style="width: 30px;" value="2.7" />, <input class="inputBox" id="txt_yThigh" type="text" style="width: 30px;" value="3.2" />)<br /> Shank: (<input class="inputBox" id="txt_xShank" type="text" style="width: 30px;" value="2.1" />, <input class="inputBox" id="txt_yShank" type="text" style="width: 30px;" value="2.5" />)<br /> Foot: (<input class="inputBox" id="txt_xFoot" type="text" style="width: 30px;" value="1.5" />, <input class="inputBox" id="txt_yFoot" type="text" style="width: 30px;" value="1.9" />)<br />
                                <br /> &nbsp;If the masses of them are respectively 9.6, 2.9, and 0.9 kg, where is the location of the entire leg?</p>
                        </div>
                        <table border="0">
                            <tbody>
                                <tr>
                                    <td>
                                        <!--Solve Button-->
                                        <button id="btn_Solve3">Show Answer</button></td>
                                    <!--New Problem Button-->
                                    <td><button id="btn_NewProblem3">New Problem</button></td>
                                </tr>
                            </tbody>
                        </table>
                        <table border="0">
                            <!--Answer 1-->
                            <tbody>
                                <tr>
                                    <td align="right">
                                        <div class="problemText">CM:</div>
                                    </td>
                                    <td><input class="answerBox" id="txt_Answer3" type="text" style="width: 80px;" /></td>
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
                                <p>Calculate the torques created by each segment, add those torques together, then divide by the total mass. &nbsp;This must be done for horizontal and vertical components individually.</p>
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
    <script type="text/javascript" src="js/quiztorque.js"></script>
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter06intro", true);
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