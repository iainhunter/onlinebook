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

    <title>Training</title>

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
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement</div>
		<p>Chapter 14: Training</p>
		<div w3-include-html="navbarcss.html"></div>
    </div>
	
	<div class="left">
        <h2>Objectives</h2>
                <ul>
                    <li>Apply knowledge of joint actions and muscle contraction types to various activities</li>
                    <li>Determine appropriate training activities for improving performance</li>
                </ul>
                <p>&nbsp;</p>



                <h1> Chapter 14: Training Mechanics</h1>
                <h2>Introduction</h2>
                <p>Many athletes have performed drills and exercises while wondering how they related to what they were training for. There are times when these exercises are explained by a coach and they have a good purpose. Other times, the athlete or performer does not know the purpose or there really is no direct link between the exercise and the performance. As you work with athletes, patients, and clients, you should carefully consider every exercise and communicate the purpose with them. It is also important to think about any exercises that are not included that should be. This chapter will help you objectively determine which exercises should and should not be included in an exercise program.</p>
                <h2>Which Exercises Fit?</h2>
                <p>Determining the appropriate exercises for any given activity can be done by checking the movements, external forces, and types of muscle contraction. Suppose you are training to kick a soccer ball a long distance from ground level (like a goal kick). The following table will help you determine which drills and exercises are appropriate for improving that perfromance (<span class="Figures">Table 1</span>).</p>
                <table style="max-width:574px" border="1">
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
                            <div align="center"><strong>Action</strong></div>
                        </td>
                        <td width="113">
                            <div align="center"><strong>Muscle Group</strong></div>
                        </td>
                        <td width="122">
                            <div align="center"><strong>Contraction</strong></div>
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

		<div class="iframe-container">
                <iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5067125476001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
		</div><br>

                <strong>Video 1:</strong> Applying biomechanics to training for a football punt
                <p>&nbsp;</p>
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
                <p>&nbsp; </p>
                <p>&nbsp; </p>
                <p>&nbsp; </p>
                <p>&nbsp; </p>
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
    <script>w3.includeHTML();</script>
</body>

</html>