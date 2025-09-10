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

    <title>Injury Mechanics</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
	    <script language="javascript" type="text/javascript" src="js/probinjury.js"></script>
	<script src="js/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	<script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js">
	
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
		<p>Chapter 14: Injury Mechanics</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1> Chapter 14: Injury Mechanics</h1>
        <h2>Objectives</h2>
    <ul>
      <li>Describe how various factors affect injury risk (force maginitude and direction, area, loading rate, frequency)</li>
      <li>Describe how tissues of the body react to stress according to Wolff's and Davis's Laws</li>
      <li>Demonstrate how to apply Yakovlev's Model of training</li>
      <li>Describe the factors that relate to overuse injury</li>
      <li>Define stress, strain, and Young's Modulus and show how to calculate each</li>
      <li>Describe how compact bone, trabecular bone, ligament, and tendon react to various stresses and strains</li>
      <li>Distinguish between intrinsic and extrensic factors related to injury development</li>
    </ul>
    <p>&nbsp;</p>
    
        
    <h2>Introduction</h2>
        
		<div id="content01"></div>
		
    <p>&nbsp;</p>
    <p><strong>The Cause of Injury</strong></p>
    <p>When a soccer player is kicked in the shin, there can be great pain and perhaps injury to the bone. However, when shin guards are in place the effect of the kick may be minimal. The difference has to do with the <span class="Definitions">pressure</span> or <span class="Definitions">stress</span> (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="Stress equals force divided by area" src="images/eq stress.gif" /></span></a></span>) placed on the area. When someone wears a shin guard, the force placed from being kicked is distributed over a greater area which decreases the area and stress to the shin. The shin guard also has some cushioning in it. This leads to the force of being kicked to be spread out over a greater time. This results in a smaller peak force during the contact, also decreasing the pressure.</p>
    <p>Along with the magnitude of force and the area of force distribution, the direction of force, loading rate, and frequency are very important to consider. Step through the video of <span class="Examples">Example 1</span>.</p>
		
    
<video id="runningcurve" class="video-js vjs-default-skin" controls width="320" height="235" poster="movies/runningcurve.jpg" preload="auto" data-setup="{}">
  <source type="video/mp4" src="movies/runningcurve.mp4"></source>
  <source type="video/ogg" src="movies/Runningcurve.ogv"></source>
  <source type="video/webm" src="movies/runningcurve.webm"></source>
</video>
    
    <p><strong>Example 1</strong>: Notice the difference between the left and right legs as these runners contact the ground on a fairly sharp curve at 4:00 min/mi pace. Even though the magnitude of force is fairly similar between left and right feet, the stresses placed on the feet and lower legs are much different due to the direction of force.</p>
    <p>&nbsp;</p>
    <p>&nbsp;</p>
    <p>Another consideration of <strong>Example 1</strong> is the loading rate and frequency. <span class="Definitions">Loading rate</span> is the change in  force divided by the change in time. In running, this may be around 30 body weights per second. In walking, this will be closer to 10 body weights per second. Impact sports may have even higher loading rates requiring helmets and pads for protection. The <span class="Definitions">frequency</span> of the activity affects the likelyhood of injury also. If some damage occurs with each impact without time for recovery, the damage is summed together and may lead to injury.</p><ul><li>Summary of factors affecting stress to tissues
      <ul>
        <li>Force magnitude</li>
        <li>Area of force distribution</li>
        <li>Direction of force</li>
        <li>Loading rate</li>
        <li>Frequency</li>
        </ul>
    </li>
      </ul>
    <p>&nbsp;</p>
<h2> Wolff's &amp; Davis's Law</h2>
<p>The previous paragraphs may lead to the conclusion that forces placed on the body should be minimized. However, a German anatomist/surgeon Julius Wolff (1836–1902) observed adaptations of bone following changes in the typical stresses placed upon those tissues. Later, an American orthopedic surgeon, Henry Davis (1807-1896), noticed soft tissues in the body also react in this way.</p>

<p>As stresses are placed upon the body, any tissue that received blood flow will gradually adapt to those stresses. This can lead to an increased ability to withstand stresses (when stresses are greater than the tissue is accustomed to) or a decreased ability to withstand stress (when stresses are lower than the tissue is accustomed to).</p>
<table><tr valign="Bottom">
<td width="275"><p><strong><img src="images/stress.jpg" width="300" height="height" style="max-width: 100%" alt="As stress and/or the number of repetitions increases, injury risk goes up."/></strong></p>
  <p><strong>Figure 1</strong>: The safe area of this graph shows where Wolff's Law holds true.  Adaptations will occur unless the tissue is pushed to the point of injury.
  </p></td><td width="313" align="Right">&nbsp;</td></tr></table>
<p>&nbsp;</p>
<p>Wolff began with focusing this law on bone, however, over time it has been applied to any tissue that can remodel through Davis's Law. This generally means any tissue that receives blood flow. When considering this curve for improving the strength of tissues, someone should find an appropriate balance between injury risk and large improvements. When someone trains close to the purple region, there will be more rapid improvements in tissue strength, but there will also be a greater risk of injury. Tissues are also very specific in how they are trained. If someone trains with a low stress and high frequency, there will be greater improvements in those conditions, but not so much in high stress low frequency situations.</p>
<p>When the frequency is too high even if stress magnitude is low an overuse injury can develop. Consider the following flow chart (<span class="Figures">Figure 2</span>). The process is easy to follow and understand. However, overuse injuries are very common. The difficulty is knowing how much damage and how much remodeling occur for each workout session. </p>
<p><img src="images/overuseflow.gif" width="588" height="height" style="max-width: 100%" alt="A flow chart of how overuse injuries are developed. If the recovery and healing can't keep up with continued damage, an overuse injury will occur."/></p>
<p><strong>Figure 2:</strong> Flow of overuse injury.</p>
<p>&nbsp;</p>
<p>Athletes and coaches can learn over time what kind of pains, resting heart rates, performance times, and other measurable or subjective methods indicate how remodeling and damage are progressing. </p>
<p>&nbsp;</p>
<h2>Yakovlev's Model</h2>
<p>Russian physiologist, Nikolai Yakovlev, observed the body's reactions to stresses and applied those reactions to appropriate training (<span class="Figures">Figure 3</span>). </p>
<table><tr valign="Bottom"><td><img src="images/yakovlev.gif" width="300" height="height" style="max-width: 100%" alt="The body gets broken down with training, then recovers to a higher level than before unless the damage was too great."/>
<td><strong>Figure 3</strong>: Yakovlev's Model of Training.</td></td></tr></table>
<p>&nbsp;</p>
<p>Let's start with the moderate training curve in blue on <span class="Figures">Figure 3</span>. The black line shows the original work capacity. When a training stimulus is introduced, the body is broken down. Due to Wolff's and Davis's Laws, the body will adapt to this stimulus by building up stronger than before the stimulus. If a new training stimulus can be introduced at &quot;Point B&quot; on the graph, the body will continue to develop according to what the stimulus was. If the training stimulus is a lower level like the red curve, the fatigue will be less and the increase in work capacity will also be less. There are also times when the training stimulus will be so demanding (racing a marathon), that the recovery will take so long, there may not even be an increase in work capacity.</p>
<p>&nbsp;</p>
<h2><!-- end #mainContent -->Stress and Strain</h2>
<p>Mechanical <span class="Definitions">stress</span> (σ) equals internal force divided by the area of force application (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 1<span><img alt="Stress equals force divided by area" src="images/eq stress.gif" /></span></a></span>) and is measured in Pascals (Pa); e.g., 1 Pa equals 1 N that is applied over 1 m<sup>2</sup>. The effect(s) of an internal force is influenced considerably by the size of the area of force application. Consequently, it is important to consider the area of internal force application, as well as force magnitude. For example, using a laboratory device, you might be able to apply an external force of 80 kN to a bone that has a cross-sectional area of 1 cm<sup>2</sup>. 800 MPa of stress will result. However, if the same force is applied to a bone that has a cross-sectional area that is twice as large (2 cm<sup>2</sup>), the involved stress will be cut in half (400 MPa). There are three primary categories of stress applied within the human body: tension, compression, and shear (<span class="Examples">Example 2</span>). Each category is based on direction of the stress, relative to the long axis of the biological structure (e.g., bone, muscle, tendon, or ligament). Tensile stress acts parallel the long axis of a biological structure and tends to elongate the structure. Compressive stress also acts parallel to the long axis of a biological structure, however, compressive stress tends to shorten the structure. Shear stress acts in a direction that is perpendicular to the long axis of the biological structure. Most external loads that act on biological structure result in a combination of the three primary stresses. For example an external load that causes a long bone to bend may result in compressive stress on one side of the bone and tensile stress on the opposite side of the bone.</p>
<table width="612" style="float: left; padding-right: 15px; padding-bottom: 15px;">
    <tbody>
        <tr>
            <td width="604" align="right" hspace="10">
            <div style="text-align: right;">
            </div>
            <p style="text-align: left;"><object id="EdgeID1" name="EdgeID1" type="text/html" width="460" height="328" data="edge/stress.html"></object></p>
            </td>
        </tr>
        <tr>
            <td class="chapterCaption"><strong>Example 2</strong>: The three types of stress.</td>
        </tr>
    </tbody>
</table>
<p>Two other important terms to consider, within this context, are (1) mechanical <span class="Definitions">strain</span> and (2) <span class="Definitions">Young's Modulus</span>. First, Mechanical strain (ε) is defined as the change in length for a biological structure divided by the original length (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 2<span><img alt="Strain equals the new length divided by the old length all divided by the new length" src="images/eq strain.gif" /></span></a></span>). In the preceding equation, l<sub>new</sub> indicates new length (following deformation) and l<sub>old</sub> indicates original length (prior to deformation). Because the measures of length in the numerator and denominator (typically meters) cancel out, strain is a dimensionless quantity. Strain usually results from stress. In other words, when a force is applied to a biological structure, stress results and that structure may change shape (deform). Return to the example of the 80 kN force applied to a bone. If the original length of the bone was 0.07 m and, following the 80 kN force application, the new length of the bone was 0.0708 m, the involved strain would equal 0.0114. The bone increased in length by 1.14%. Second, Young’s Modulus (E) (<span class="Figures"><a class="eqthumbnail" href="#thumb">Equation 3<span><img alt="Young's modulus equals stress divided by strain" src="images/eq youngs.gif" /></span></a></span>) is a measure that describes the stiffness or compliance of a biological structure. Young’s Modulus indicates how much force is required to deform a biological structure. Young’s Modulus equals stress divided by strain, or the slope of the stress-strain curve. A steep stress-strain curve indicates a stiff structure, while a more gradual stress-strain curve indicates a more compliant structure. Young’s Modulus is measured in Pa. Returning a final time to the example of the bone that was stressed and strained: assuming a stress of 800 MPa and a resulting strain of 0.0114, Young’s Modulus for this particular example would equal 70 GPa. By observing the stress/strain characteristics of various biological structures, including Young’s Modulus, we are often able to better understand the mechanical properties of our biological tissues.</p>
<p> Most biological structures, including bones, muscles, tendons, and ligaments, are anisotropic. This means that the stress-strain characteristics differ, depending on the stress direction. Bones, muscles, tendons, and ligaments respond differently to different kinds of stress (<span class="Figures">Table 1</span>). For example, Frankel and Burstein (1970) demonstrated anisotropic behavior of cortical bone from the shaft of human femur: before failing, this specific bone tissue was able to bear 133 MPa of tensile stress, 193 MPa of compressive stress, and only 68 MPa of shear stress. Generally speaking, our bones can bear greater compressive stress than shear and tensiles stresses. Our connective tissues (ligaments and tendons) are also anisotropic. The arrangement of collagen within tendons allows tendons to bear greater tensile stress than compressive and shear stress. Also due to a unique arrangement of collagen, ligaments are able to bear greater shear stress, relative to tendons, and are also able to effectively bear tensile stress.</p>
<center>
<table width="530" border="1">
    <tbody>
        <tr>
            <td align="center" colspan="2" style="border:0pt none; border-image: initial;"> </td>
            <td align="center" style="width: 82px;"><strong>Tension</strong></td>
            <td align="center" style="width: 113px;"><strong>Compression</strong></td>
            <td align="center" style="width: 63px;"><strong>Shear</strong></td>
        </tr>
        <tr>
            <td align="center" rowspan="2" style="width: 100px;"><strong>Compact Bone</strong></td>
            <td align="center" style="width: 108px;">Stress (MPa)</td>
            <td align="center">90-170</td>
            <td align="center">100-280</td>
            <td align="center">50-100</td>
        </tr>
        <tr>
            <td align="center">Strain (%)</td>
            <td align="center">0.7-5</td>
            <td align="center">1-2.4</td>
            <td align="center" rowspan="7" style="border:0pt none; "> </td>
        </tr>

        <tr>
            <td align="center" rowspan="2"><strong>Ligament</strong></td>
            <td align="center">Stress (MPa)</td>
            <td align="center">1-2</td>
        </tr>
        <tr>
            <td align="center">Strain (%)</td>
            <td align="center">30-125</td>
        </tr>
        <tr>
            <td align="center" rowspan="2"><strong>Tendon</strong></td>
            <td align="center">Stress (MPa)</td>
            <td align="center">40-100</td>
        </tr>
        <tr>
            <td align="center">Strain (%)</td>
            <td align="center">10-17</td>
        </tr>
    </tbody>
</table>
</center>
<p class="chapterCaption">
<strong>Table 1</strong>: Stress and strain values to where tissues would likely fail.
</p>
<p>&nbsp;</p>
<p>Biological tissues follow stress/strain curves that help us understand the responses of these tissues to stress and strain (<span class="Figures">Figure 4</span>).</p>
<p><img src="images/bonestress-strain.jpg" width="305" height="height" style="max-width: 100%" alt="When stress is added, strain increases.  At the yield point, strain begins to increase more rapidly until failure."/></p>
<p><strong>Figure 4:</strong> Stress/strain curve of a bovine fibrolamellar bone under tension. </p>
<p>&nbsp;</p>
<p>Prior to the yield point is the elastic deformation region. Beyond the yield point is the plastic deformation region. In the elastic region, when the load creating the stress and strain is released, the tissue will return to its original shape and length. If the tissue enters the plastic region, some of the deformation will remain when the load is released. If the load creates too much stress or strain, it will reach the ultimate strength (also known as failure). This is where complete rupture or fracture will occur. Various tissues will have more or less strength and different points of yield and failure based upon their physical makeup, direction of force placed upon it, and the velocity of strain (since most biological tissues are viscoelastic).</p>
<p>&nbsp;</p>
<h2>Intrinsic and Extrinsic Factors</h2>
<p>  Numerous  intrinsic factors contribute to injury risk during physical activity. Within  this context, intrinsic factors are defined as factors that are directly  related to the individual participating in the activity. Body mass is an  intrinsic factor that can influence injury risk. Increased body mass leads to larger forces placed upon bones which could lead to greater risk fo fracture. However, increased body mass also relates to more dense bones. This could lead to smaller risk of fractures. Skeletal density, alignment, and asymmetry, are other  intrinsic factors that are known to affect injury risk. As skeletal density  decreases, the risk of skeletal fractures increases. Certain skeletal  malalignments and asymmetries are believed to alter loading patterns across the  musculoskeletal system and result in various orthopedic pathologies. Muscular  strength, endurance, and firing patterns are other intrinsic factors that  influence injury risk. For example, researchers have hypothesized that abnormal  firing patterns for ankle invertors and evertors contribute to chronic ankle  instability. Previous history of injury is yet another intrinsic factor that  can influence injury risk. When an individual experiences an ankle sprain, he  or she is much more likely to experience reoccurring bouts of ankle instability.  Finally, although it is not well understood, it is believed that psychological  factors also affect injury risk. Some of these factors may include motivation or  tolerance for pain.</p>
<p> Extrinsic factors  also contribute to injury risk during physical activity. Within this context, extrinsic  factors are defined as factors that are related more directly to the activity,  rather than the participant, or the environment during performance of the  activity. The nature of the task, for example, is an extrinsic factor that can affect  injury risk. How fast, intense, or long is the activity? It should not be  surprising that a fast, intense, long activity likely involves more injury risk  that an activity that is less intense and shorter in duration. The level of the  opponent may affect injury risk, especially related to high-contact sports such  as basketball or rugby. In these types of sports, you may be more likely to be  injured if you are playing against a large, strong opponent. Equipment is also an  extrinsic factor that can also influence injury risk. Proper equipment is  imperative for safety in many athletic activities such as cycling, gymnastics,  track and field, and running. Playing surface can increase or decrease injury  risk and is an extrinsic factor. Hockey players are unlikely to rupture their  ACL, due to the low friction coefficient associated with a hockey skate and  ice. Conversely, athletes participating in sports on artificial turf may be  more likely to experience a knee injury; this is due to high coefficients of  friction between the athletic shoe and artificial turf. Finally, weather is an  extrinsic factor that can alter injury risks in outdoor sports such as cycling  and running. It is important to be aware of and avoid potentially adverse  weather conditions while participating in outdoor athletic events. </p>
<p>The key is to determine which factors, whether intrinsic or extrinsic, actually caused a given injury. It could be a combination and might not be the same for one person than another. If someone can determine which factor or factors led to the injury, effective rehabilitation methods and prevention of future injury will be much more successful.</p>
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
	&\large  \sigma = \frac{F}{A} &\\
	\end{flalign*}
	</div>
    <h5>Equation 1: Stress (&sigma;) is the ratio of force (F) and area (A). The unit for stress is the same as pressure, the Pascal (Pa) which is N/m<sup>2</sup>.</h5>
    <p>&nbsp;</p>
				
    <div class="mathjax">
	\begin{flalign*}
	&\large  \epsilon = \frac{l_{new}-l_{old}}{l_{old}} &\\
	\end{flalign*}
	</div>
    <h5>Equation 2: Strain (&epsilon;) is the ratio of the change in length of a tissue (l<sub>new</sub> - l<sub>orig</sub>) divided by the original length (l<sub>orig</sub>). Consistent length units must be used. There is no unit for strain, but it is often reported as a percent of original length.</h5>
    <p>&nbsp;</p>
	
    <div class="mathjax">
	\begin{flalign*}
	&\large  E = \frac{\sigma}{\epsilon} &\\
	\end{flalign*}
	</div>
    <h5>Equation 3: Young's Modulus (E) is the ratio of stress (&sigma;) to strain (&epsilon;). The unit for Young's Modulus is the Pascal (Pa).</h5>
    <p>&nbsp;</p>
    <p>&nbsp;</p>
    
                <!--     Sample Problems     -->

                <h2>Practice
  <!-- end #sidebar1 --></h2>
                <p>


                    <!--Problem 1-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">While landing from a vertical jump, an Achilles tendon has a cross-sectional area of <input class="inputBox" id="txt_Area" type="text" value="0.34" /> cm<sup>2</sup> and has a force of <input class="inputBox" id="txt_Force" type="text" value="2105" /> N placed upon it.  What is the stress?</div>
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
            <div class="problemText">Stress (MPa):</div>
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
<p>Remember that the cross-sectional area needs to be in m<sup>2</sup>.  This means you must do the conversion from cm to m twice.  For example, 0.34 cm<sup>2</sup> should become 0.000034 m<sup>2</sup>.  The final answer for stress in a body is often reported in mega pascals (MPa).</p>
</div>
</div>
</div>
</div>
<br />
<!--Problem 2-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">The resting length of an Achilles tendon is <input class="inputBox" id="txt_Old" type="text" value="21.2" /> cm. While pushing off the ground in a vertical jump, it is stretched to <input class="inputBox" id="txt_New" type="text" value="22.5" /> cm.  What is the strain on this tendon?</div>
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
            <div class="problemText">Strain (%):</div>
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
<p>Use Equation 2 for this problem then convert from decimal to percent.</p>
</div>
</div>
</div>
</div>
<br />
<!--Problem 3-->
<div class="practiceProblem">
<div class="main">
<div class="problemText">A patella tendon receives <input class="inputBox" id="txt_Stress" type="text" value="52" /> MPa of stress during a drop-landing. If the strain at this time is <input class="inputBox" id="txt_Strain" type="text" value="12" /> %. What is Young's Modulus for this situation?</div>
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
    <!--Answer 1-->
    <tbody>
        <tr>
            <td align="right">
            <div class="problemText">Young's Modulus (MPa):</div>
            </td>
            <td><input class="answerBox" id="txt_Answer3" type="text" /></td>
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
<p>Within the body, units other than SI units are often used since such large or small numbers are often needed to generate simpler numbers to look at.</p>
</div>
</div>
</div>
</div>

</p>
<p>&nbsp; </p>
<p>&nbsp; </p>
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter14intro", true);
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

