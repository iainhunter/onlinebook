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

    <title>Performance</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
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
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement</div>
		<p>Chapter 13: Performance</p>
		<div w3-include-html="navbarcss.html"></div>
    </div>
	
	<div class="left">
        <h3>Objectives</h3>
    <ul>
      <li>Describe the process for a complete understanding an activity.</li>
      <li>Make connections between mechanical laws and aspects of technique.</li>
      <li>Demonstrate how to observe technique and correct errors in performance.</li>
    </ul>
    
    <h2> Chapter 13: Performance Mechanics</h2>
    <h3>Introduction</h3>
    <p>After learning the concepts in the previous chapters, you are now ready to apply them to improving performance.<span class="GroupQuestion"></span> Coaches are required to observe performances (sometimes with the help of video replay) and provide advice for improvement. Therapists ensure proper technique used in rehabilitation exercises. Other medical professionals also need to find ways to improve forces and positions to help in overcoming injury and performing everyday activities.</p>
    <p>Once a coach or athlete really understands all that is involved in a performance, he or she can determine which characteristics of technique will lead to certain outcomes.</p>
    <p>      Once these characteristics and outcomes are well-understood, the coach or athlete will know which characteristics to adjust as a result of the outcome.</p>
    <h3>Understand the Activity</h3>
    <p>Before any improvements can be made in technique, the activity must be well-understood. This includes:</p>
    <ul>
      <li>Gaining a general knowledge of activity</li>
      <li>Knowing the rules</li>
      <li>Understanding the purposes of the skills involved in the activity</li>
      <li>Determining the characteristics that help accomplish the purposes</li>
    </ul>
    <p>After knowing the general idea of what is desired with the activity, you must gain a complete knowledge of any required rules. For example, there is quite a bit of flexibility in constructing the discus for field events (<a href="http://www.iaaf.org/mm/Document/AboutIAAF/Publications/05/47/80/20091027085725_httppostedfile_CompRules-BAT_17164.pdf" class="LNKCrosslink">IAAF Rulebook</a>, check page 189). Various materials may be used, the discus can be hollow or solid, and has a range of dimensions that can be used. Optimizing these characteristics allows a discus to be built with specific athlete's needs in mind. However, there are limits to all of these characteristics that will be measured before competition.</p>
    <p>Once you have the knowledge of the activity and rules, you are ready to decide on the specific purpose of each component of the activity. This can be done generally, for example, in a golf drive for distance, the purpose might be: &quot;Hit the ball as far as possible in the right direction&quot;. However, if you can describe the purpose using mechanical terms, the means of accomplishing the purpose are much easier to determine. Consider this alternate way of describing the purpose of the golf drive: &quot;Maximize club head velocity while optimizing the fluid dynamics and club head angles and direction.&quot; This version helps a golfer determine the specific characteristics of technique that will help him or her become more succesful in a golf drive. Using the alternate description which uses mechanical terms leads to ideas like:</p>
    <table style="max-width: 600px" border="1">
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
      <a class="LNKCrosslink" href="images/fastballflow.gif">Fastball in baseball</a><br />
      <a class="LNKCrosslink" href="images/tennisflow.gif">Forehand drive in tennis</a><br />
    <a class="LNKCrosslink" href="images/sprintflow.gif">Sprint running</a></p>
    <p>&nbsp;</p>
    <h3>Examples of Performance Improvement</h3>
    <p>The general process of analyzing performance for technique improvement </p>
    <p><a href="tennisserve.html" class="LNKCrosslink">Tennis Serve</a></p>
    <p><a href="deadlift.html" class="LNKCrosslink">Dead Lift</a></p>
    <h3>&nbsp;</h3>
<h3>Observing the performance</h3>
    <p>Once the activity is well-understood, the next step is to observe the performance. The purpose of the observation is to find errors in performace where improvements can be made. The following considerations should be made when planning the observation:    </p>
    <ul>
      <li>What will be the focus of the observation?      
        <ul>
          <li>Knowing the characteristic of technique that is the focus of the observation will make the observer much more likely to see the characterisic that is under question.</li>
      </ul>
	  </li>    
      <li>Where is the best place to observe from?
        <ul>
          <li>After doing all that is planned in the Understanding the Activity section, finding the most appropriate place to observe from will make you more likely to see what is needed to improve performance.</li>
        </ul>
	  </li>
      <li>What is the skill level of the participant?
        <ul>
          <li>Different characteristics will likely be focused on depending upon the performance level of the participant. This will likely affect the first two questions in this list.</li>
        </ul>
      </li>
      <li>How might the conditions affect performance?
        <ul>
          <li>Varying weather conditions, playing surfaces, participation levels, or other factors may change what will be considered optimal performance.</li>
        </ul>
      </li>
    </ul>
    <p>&nbsp;</p>

    <h3>Evaluation of the performance</h3>
      <p>Once the issues to work on have been observed, the following questions will help in understanding the best approach to correcting any errors.</p>
      <ul>
      <li>Is the performer at risk of injury?
        <ul>
          <li>Whenever there is a potential injury risk due to the error, it must be fixed immediately (ahead of any other errors).</li>
        </ul>
      </li>
      <li>How long will it take to correct the error(s)?</li>
      <li>How large of an effect does the error have on performance?
        <ul>
          <li>When multiple errors are observed, the ones that do not take as long to fix and those that have a larger effect on performance should be corrected first.</li>
        </ul>
      </li>
      <li>Is the error due to technique issues or a lack of strength?
        <ul>
          <li>Sometimes the error is due to a lack of strength. When this is the case, improving strength will often allow the performer to correct the error without additional instruction.</li>
        </ul>
      </li>
      <li>Is the error due to inadequate or innapropriate equipment?
        <ul>
          <li>When equipment is not the correct size or inadequate in some other way, the outcomes of the event may be affected.</li>
        </ul>
      </li>
      <li>Was the error due to something that occured earlier in the performance?
        <ul>
          <li>The most common situation is when the observed error is actully the outcome of something that happended earlier in the performance. Determining these errors can be very complex and requires a strong understanding of the event and the mechanics behind it.</li>
        </ul>
      </li>
      </ul>
      
      
      
      <div class="iframe-container"><iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067100762001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
		</div>


<strong>Video 1:</strong> Example of how mechanical factors that affect performance relate to high jumping
<p>&nbsp;</p>
<p>&nbsp;</p>

            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

<h3>Practice</h3>
<p>Consider activities you have been involved in and go through the process (in a live activity or with video) to observe and evaluate the performance.</p>
<p>&nbsp; </p>
<p>&nbsp;</p>
 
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
</body>

</html>


