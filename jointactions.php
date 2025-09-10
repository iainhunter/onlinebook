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
    <title>Joint Actions</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    <!-- <link href='http://biomechanics.byu.edu/onlinebook/edge/jointactions/media-player.css' rel='stylesheet' />
	<script src='http://biomechanics.byu.edu/onlinebook/edge/jointactions/media-player.js'></script>  -->
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probforces.js"></script>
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
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Chapter 7: Joint Actions</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h1>Chapter 7: Joint Actions</h1>
        <h2>Objectives</h2>
                <ul>
                    <li>Demonstrate a knowledge of spatial and directional terminology.</li>
                    <li>Demonstrate a knowledge of the joint actions listed in this chapter.</li>
                    <li>Describe various muscles with their joint action, origin, and insertion.</li>
                </ul>

                
                <h2>Introduction</h2>
		
				
		
		<!--  <p>&nbsp;</p>
		<h2>Introduction</h2>  -->
    
		<div id="content01"></div>
		
                <h2>Joint Actions</h2>
                <table width="310" align="Right" cellpadding="10">
                    <tr>
                        <td><img src="images/spatial.jpg" width="300" height="height" style="max-width: 100%" alt="" /></td>
                    </tr>
                    <tr>
                        <td><strong>Figure 1</strong>:Spatial terminology. Joint actions are often described by the plane they move parallel to or the axis they rotate around.</td>
                    </tr>
                </table>
                <p>The joint actions in this section are categorized by axes and planes of motion (<span class="Figures">Figure 1</span>). The knee of the runner in Figure 1 is performing flexion and extension. The joint actions in this section are separated into categories according to the axes of rotation. </p>
                <ul>
                    <li><span class="Definitions">Transverse Axis</span>/<span class="Definitions">Sagittal Plane</span></li>
                    <li><span class="Definitions">Anterior-posterior Axis</span>/<span class="Definitions">Frontal Plane</span></li>
                    <li><span class="Definitions">Longitudinal Axis</span>/<span class="Definitions">Transverse Plane</span></li>
                </ul>
                <p>The intersection point of these axes and planes is the center of mass of the body while in anatomical position. When someone goes out of anatomical position, the intersection point stays where it was (somewhere in the pelvis). Along with this global system for defining body position, each joint also has a local system of reference. Thus, the elbow performing flexion and extension is always considered rotating around the transverse axis and is parallel to the sagittal plane.</p>
                <p>These links show the actions you will be responsible for.</p>
		
		<p> <b>Sagittal Plane Motions/Transverse Axis</b><br />
  <a href="images/jointactions/actionssagittalnowords.jpg" class="LNKCrosslink">Flexion, extension, hyperextension, dorsiflexion, and plantar flexion</a><br />
  <a href="images/jointactions/actionssagittal.jpg" class="LNKCrosslink">Flexion, extension, hyperextension, dorsiflexion, and plantar flexion (with answers)</a></p>
<b>Frontal Plane Motions/Anterior-Posterior Axis</b><br /><a href="images/jointactions/actionsfrontalnowords.jpg" class="LNKCrosslink">Adduction, abduction, radial deviation, ulnar deviation, eversion, inversion, and lateral flexion</a><br />
<a href="images/jointactions/actionsfrontal.jpg" class="LNKCrosslink">Adduction, abduction, radial deviation, ulnar deviation, eversion, inversion, and lateral flexion (with answers)</a><br />
<br />
<b>Transverse Plane Motions/Longitudinal Axis</b><br />
<a href="images/jointactions/actionstransversenowords.jpg" class="LNKCrosslink">Rotation, horizontal abduction and adduction, supination, and pronation</a><br />
<a href="images/jointactions/actionstransverse.jpg" class="LNKCrosslink">Rotation, horizontal abduction and adduction, supination, and pronation (with answers)</a><br />
<br />
Supination of the foot and ankle<br />
<ul>
    <li>Ankle inversion</li>
    <li>Plantar flexion</li>
    <li>Sub-talar joint adduction</li>
</ul>
		
                <p><!-- Joint actions videos  -->			  </p>
              <p><a href="edge/jointactions/jointactions.html" class="LNKCrosslink">Practice</a> using videos of joint actions</p>
				<p>&nbsp;</p>
				
				
				
				
				
                <p>Gymnastics provides a setting to demonstrate many joint actions (<span class="Examples">Video 1</span>).</p>



                    <div class="iframe-container">
						<iframe src="//players.brightcove.net/1126213333001/default_default/index.html?videoId=5071342887001" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
					</div>
				<br />

                <strong>Video 1:</strong> Various joint actions demonstrated through gymnastics.
                <p>&nbsp;</p>

                <h2>Conclusion</h2>
                <p>Knowing the terminology for referencing the body and of joint actions will help you accurately describe body positions and movements. This will help in understanding journal articles, perform and teach rehabilitation exercises correctly, and understand how individual muscles affect movement.</p>
           		<p>&nbsp;</p>
          		<p>&nbsp;</p>
           		<p>&nbsp;</p>
           		<p>&nbsp;</p>
            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                <h2>Practice</h2>
                <!-- <p>Click <a href="flash/muscles.swf" class="LNKCrosslink">here</a> for muscle origin, insertion, and action practice.</p>
                <p>Click <a href="lower body.html" class="LNKCrosslink">here</a> for lower body joint action practice.</p> -->
                <p>Consider various sporting events. Practice naming the joint actions throughout the body.</p>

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
    <script type="text/javascript" src="js/quizjointactions.js"></script>
    <script>w3.includeHTML();</script>
	
	<script>
w3.includeHTML();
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter07intro", true);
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