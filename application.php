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
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Biomechanics Applied</title>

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
		<p>Chapter 13: Biomechanics Applied</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1> Chapter 13: Biomechanics Applied</h1>
        <h2>Objectives</h2>

                <ul>
                    <li>Apply knowledge of joint actions and muscle contraction types to various activities</li>
                    <li>Determine appropriate training activities for improving performance</li>
                    <li>Describe the process for a complete understanding an activity</li>
                    <li>Make connections between mechanical laws and aspects of technique</li>
                    <li>Demonstrate how to observe technique and correct errors in performance </li>
                </ul>

                
		
				
		
		<!--  <p>&nbsp;</p>
		<h2>Introduction</h2>  -->
    
		<div id="content01"></div>
		
		
                <h2>Physics to Improve Training</h2>
                <p>Many athletes have performed drills and exercises while wondering how they related to what they were training for. There are times when these exercises are explained by a coach and they have a good purpose. Other times, the athlete or performer does not know the purpose or there really is no direct link between the exercise and the performance. As you work with athletes, patients, and clients, you should carefully consider every exercise and communicate the purpose with them. It is also important to think about any exercises that are not included that should be. This chapter will help you objectively determine which exercises should and should not be included in an exercise program.</p>
                <h2>Which Exercises Fit?</h2>
                <p>Determining the appropriate exercises for any given activity can be done by checking the movements, external forces, and types of muscle contraction. Suppose you are training to kick a soccer ball a long distance from ground level (like a goal kick). The following table will help you determine which drills and exercises are appropriate for improving that perfromance (<span class="Figures">Table 1</span>).</p>
                <table width="574" border="1">
                    <tr bgcolor="#000000">
                        <td colspan="5">
                            <div align="center"><strong><font color="#FFFFFF">Standing Long Jump</font></strong></div>
                        </td>
                    </tr>
                    <tr bgcolor="#CCCCCC">
                        <td width="84">
                            <div align="center"><strong>Phase</strong></div>
                        </td>
                        <td width="100">
                            <div align="center"><strong>Joint</strong></div>
                        </td>
                        <td width="121">
                            <div align="center"><strong>Joint Action</strong></div>
                        </td>
                        <td width="113">
                            <div align="center"><strong>Muscle Group</strong></div>
                        </td>
                        <td width="122">
                            <div align="center"><strong>Type of Activation</strong></div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div align="center">Loading</div>
                        </td>
                        <td>
                            <div align="center">Shoulder</div>
                        </td>
                        <td>
                            <div align="center">Hyper extension</div>
                        </td>
                        <td>
                            <div align="center">Shoulder Extensors</div>
                        </td>
                        <td>
                            <div align="center">Concentric</div>
                        </td>
                    </tr>
                    <tr bgcolor="#CCCCCC">
                        <td>
                            <div align="center">Push off</div>
                        </td>
                        <td>
                            <div align="center">Shoulder</div>
                        </td>
                        <td>
                            <div align="center">Flexion</div>
                        </td>
                        <td>
                            <div align="center">Shoulder Flexors</div>
                        </td>
                        <td>
                            <div align="center">Concentric</div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div align="center">Loading</div>
                        </td>
                        <td>
                            <div align="center">Hip</div>
                        </td>
                        <td>
                            <div align="center">Flexion</div>
                        </td>
                        <td>
                            <div align="center">Hip Extensors</div>
                        </td>
                        <td>
                            <div align="center">Eccentric</div>
                        </td>
                    </tr>
                    <tr bgcolor="#CCCCCC">
                        <td>
                            <div align="center">Push off</div>
                        </td>
                        <td>
                            <div align="center">Hip</div>
                        </td>
                        <td>
                            <div align="center">Extension</div>
                        </td>
                        <td>
                            <div align="center">Hip Extensors</div>
                        </td>
                        <td>
                            <div align="center">Concentric</div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div align="center">Loading</div>
                        </td>
                        <td>
                            <div align="center">Knee</div>
                        </td>
                        <td>
                            <div align="center">Flexion</div>
                        </td>
                        <td>
                            <div align="center">Knee Extensors</div>
                        </td>
                        <td>
                            <div align="center">Eccentric</div>
                        </td>
                    </tr>
                    <tr bgcolor="#CCCCCC">
                        <td>
                            <div align="center">Push off</div>
                        </td>
                        <td>
                            <div align="center">Knee</div>
                        </td>
                        <td>
                            <div align="center">Extension</div>
                        </td>
                        <td>
                            <div align="center">Knee Extensors</div>
                        </td>
                        <td>
                            <div align="center">Concentric</div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div align="center">Loading</div>
                        </td>
                        <td>
                            <div align="center">Ankle</div>
                        </td>
                        <td>
                            <div align="center">Dorsi Flexion</div>
                        </td>
                        <td>
                            <div align="center">Plantar Flexors</div>
                        </td>
                        <td>
                            <div align="center">Eccentric</div>
                        </td>
                    </tr>
                    <tr bgcolor="#CCCCCC">
                        <td>
                            <div align="center">Push off</div>
                        </td>
                        <td>
                            <div align="center">Ankle</div>
                        </td>
                        <td>
                            <div align="center">Plantar Flexion</div>
                        </td>
                        <td>
                            <div align="center">Plantar Flexors</div>
                        </td>
                        <td>
                            <div align="center">Concentric</div>
                        </td>
                    </tr>
                </table>

                <p>After creating this type of table, appropriate exercises can be determined. The exercises should include the joints through the involved actions with the same type of muscle contractions. Any exercises that are already being completed should also be checked to see that they are helping with the desired performance. In the standing long jump example, an appropriate exercise would be squats. Squats include the hip, knee, and ankle with the correct muscle groups through the same types of contraction. However, hamstring curls will not directly help in standing long jump performance since there is never a time when knee flexion using the knee flexors concentrically occurs.</p>
                <p>As you set up training programs for performance and rehabilitation, make sure you consider the exercises so that they appropriately match with the desired outcomes (<span class="Examples">Video 1</span>).</p>

                <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067125476001" allowfullscreen webkitallowfullscreen mozallowfullscreen width="720" height="480"></iframe>
                <br>

                <strong>Video 1:</strong> Applying biomechanics to training for a football punt
                <p>&nbsp;</p>
                <h2>Physics to Improve Performance</h2>
                <p>After learning the concepts in the previous chapters, you are now ready to apply them to improving performance.<span class="GroupQuestion"></span> Coaches are required to observe performances (sometimes with the help of video replay) and provide advice for improvement. Therapists ensure proper technique used in rehabilitation exercises. Other medical professionals also need to find ways to improve forces and positions to help in overcoming injury and performing everyday activities.</p>
                <p>Once a coach or athlete really understands all that is involved in a performance, he or she can determine which characteristics of technique will lead to certain outcomes.</p>
                <p> Once these characteristics and outcomes are well-understood, the coach or athlete will know which characteristics to adjust as a result of the outcome.                </p>
                <p>After knowing the general idea of what is desired with the activity, you must gain a complete knowledge of any required rules. For example, there is quite a bit of flexibility in constructing the discus for field events (<a href="http://www.iaaf.org/mm/Document/AboutIAAF/Publications/05/47/80/20091027085725_httppostedfile_CompRules-BAT_17164.pdf" class="LNKCrosslink">IAAF Rulebook</a>, check page 189). Various materials may be used, the discus can be hollow or solid, and has a range of dimensions that can be used. Optimizing these characteristics allows a discus to be built with specific athlete's needs in mind. However, there are limits to all of these characteristics that will be measured before competition. For an elite discus thrower, a discus with a high moment of inertia by distributing much of its mass towards the outer edge is desirable. This will help the discus maintian its flight position more effectively as long as it is spinning fast enough. A slower or beginning thrower will likely not be able to get a high enough angular velocity if the mass is towards the outer edge and will obtain a better discus flight with a lower angular inertia discus with which they will be able to get a higher spin rate.</p>
                <p>The next step is determining which movements and positions will be most effective. In a golf drive for distance, the purpose might be: &quot;Hit the ball as far as possible in the right direction&quot;. However, if you can describe the purpose using mechanical terms, the means of accomplishing the purpose are much easier to determine. Consider this alternate way of describing the purpose of the golf drive: &quot;Maximize club head velocity while optimizing the fluid dynamics and direction.&quot; This version helps a golfer determine the specific characteristics of technique that will help him or her become more succesful in a golf drive. Using the alternate description which uses mechanical terms leads to ideas like:</p>
                <table width="600" border="1">
                  <tr>
                    <td width="295"><div align="center"><strong>Characteristic</strong></div></td>
                    <td width="295"><div align="center"><strong>Influence</strong></div></td>
                  </tr>
                  <tr>
                    <td valign="Top">Engage rotation of the wrists immediately prior to impact with the club</td>
                    <td valign="Top">This will increase the angular velocity of the club, which leads to a greater club head velocity</td>
                  </tr>
                  <tr>
                    <td valign="Top">Place the feet in the optimal position to create an optimal direction of the club head</td>
                    <td valign="Top">This will send the ball in the optimal direction for maximum distance</td>
                  </tr>
                  <tr>
                    <td valign="Top">Choose an appropriate club length</td>
                    <td valign="Top">This will help with accuracy and linear velocity of the club head</td>
                  </tr>
                  <tr>
                    <td valign="Top">Choose and appropriate loft angle for the club</td>
                    <td valign="Top">This will get the optimal angle and amount of backspin on the ball</td>
                  </tr>
                </table>
                <p>In a golf swing, there are many other characteristics that should be considered. This list is designed to give you a start on how to create the characteristics of technique once the purpose has been described in mechanical terms.</p>
                <p>Breaking down the performance into the mechanical components can help comprehend how various changes in technique will affect performance. Here are some examples:</p>
                <p><strong>Example analyses</strong><br />
                  <a class="LNKCrosslink" href="images/flowshotput.png">Shot Put</a><br />
                  <a class="LNKCrosslink" href="images/flowjavelin.png">Javelin Throw</a><br />
                  <a class="LNKCrosslink" href="images/flowlongjump.png">Long Jump</a></p>
                <p>&nbsp;</p>
                <h2>Examples of Performance Improvement</h2>
                <p>The general process of analyzing performance for technique improvement </p>
                <p><a href="tennisserve.html" class="LNKCrosslink">Tennis Serve</a></p>
                <p><a href="deadlift.html" class="LNKCrosslink">Dead Lift</a></p>
                <h2>&nbsp;</h2>
                <h2>Observing the performance</h2>
                <p>Once the activity is well-understood, the next step is to observe the performance. The purpose of the observation is to find errors in performace where improvements can be made. The following considerations should be made when planning the observation: </p>
                <ul>
                  <li><strong>Focus</strong>
                    <ul>
                      <li>Knowing the characteristic of technique that is the focus of the observation will make the observer much more likely to see the characterisic that is under question.</li>
                    </ul>
                  </li>
                  <li><strong>Location</strong>
                    <ul>
                      <li>After doing all that is planned in the Understanding the Activity section, finding the most appropriate place to observe from will make you more likely to see what is needed to improve performance.</li>
                    </ul>
                  </li>
                  <li><strong>Ability</strong>
                    <ul>
                      <li>Different characteristics will likely be focused on depending upon the performance level of the participant. This will likely affect the first two questions in this list.</li>
                    </ul>
                  </li>
                  <li><strong>External factors</strong>
                    <ul>
                      <li>Varying weather conditions, playing surfaces, footwear, equipment, competition levels, or other factors may change what will be considered optimal performance.</li>
                    </ul>
                  </li>
                </ul>
                <p>&nbsp;</p>
                <h2>Evaluation of the performance</h2>
                <p>Once the issues to work on have been observed, the following consideration will help identify what led to the errors.</p>
                <ul>
				  <li><strong>Cause of errors</strong>
                    <ul>
                      <li>The most common situation is when the observed error is actully the outcome of something that happended earlier in the performance. Determining these errors can be very complex and requires a strong understanding of the event and the mechanics behind it.</li>
                    </ul>
                  </li>
                  <li><strong>Injury risk</strong>
                    <ul>
                      <li>Whenever there is a potential injury risk due to the error, it must be fixed immediately (ahead of any other errors).</li>
                    </ul>
                  </li>
                  <li><strong>Movement retraining</strong>
					<ul>
                      <li>With multiple concerns, focusing on the one that takes the least time to correct will accelerate learning.</li>
                    </ul>
				  </li>
                  <li><strong>Magnitude of error</strong>
                    <ul>
                      <li>When multiple errors are observed, the ones that do not take as long to fix and those that have a larger effect on performance should be corrected first.</li>
                    </ul>
                  </li>
                  <li><strong>Strength</strong>
                    <ul>
                      <li>Sometimes the error is due to a lack of strength. When this is the case, improving strength will often allow the performer to correct the error without additional instruction.</li>
                    </ul>
                  </li>
                  <li><strong>Equipment</strong>
                    <ul>
                      <li>When equipment is not the correct size or inadequate in some other way, the outcomes of the event may be affected.</li>
                    </ul>
                  </li>

                </ul>
                <div class="videoWrapper">
                  <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067100762001" 
allowfullscreen 
webkitallowfullscreen 
mozallowfullscreen 
width="720" 
height="480"></iframe>
                </div>
                <strong>Video 2:</strong> Example of how mechanical factors that affect performance relate to high jumping
                <p></p>
                <p>&nbsp;</p>
		
		<h2>Rehabilitation</h2>
		Following an <a href="https://en.wikipedia.org/wiki/Anterior_cruciate_ligament_reconstruction" class="LNKCrossLink">ACL reconstruction</a>, a few months of rehabilitation are typically required.  During this time, there will be a noticable assymetry between right and left movements.  This limping can cause damage to the uninjured side.  As you consider, recovery from any injury, it is important to understand the forces and directions of forces on healthy and uninjured areas.  Some loading of injured sides will be a benefit to blood flow and remodeling of damaged tissue.  Applying what you have learned through this book will strengthen your understanding of how to best train the body for recovery and strengthening.
		
		
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
 				<p>&nbsp;</p>


            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">
                <h2>Practice</h2>
                <p>Choose an activity and create a table for designing a training program (see Table 1 for an example).</p>
                <p>Determine appropriate exercises that match the table.</p>
				<p>&nbsp; </p>
                <p>Consider the activites you are interested in and determine the causes of optimal and negative performance.</p>				
                <p>&nbsp; </p>
                <p>&nbsp; </p>
                <p>&nbsp; </p>
                <p>&nbsp; </p>
            </div>

            <div class="row">
                <div class="text-center col-md-6 col-md-offset-3">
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter13intro", true);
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