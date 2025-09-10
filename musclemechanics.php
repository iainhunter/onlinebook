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
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Muscle Mechanics</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/definitions.js"></script>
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
		<p>Chapter 11: Muscle Mechanics</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
		<h2> Chapter 11: Muscle Mechanics</h2>
        <h3>Objectives</h3>
                <ul>
                    <li>Describe the effect of fiber direction, cross-sectional area, and fiber length on muscle force</li>
                    <li>Distinguish between the various types of muscle fiber for endurance and speed</li>
                    <li>Describe the three types of muscle activations</li>
                </ul>



                <div id="mainContent">
                    
                    <h3>Introduction</h3>
					
					<div id="content01"></div>
					
					
					
                    <p>An understanding of how muscles produce force and respond to external force is important to individuals who desire to understand human biomechanics. The purpose of this chapter is to discuss some of the numerous factors that affect force production capability for human skeletal muscle and how these factors relate to human strength. Within this chapter, we will also introduce several mechanical terms that assist in the study of muscle mechanics.</p>
                    <p> There are numerous factors that influence your ability to produce active muscle force using your skeletal muscles. The factors that will be discussed within this chapter are muscle <span class="Definitions">cross-sectional area</span>, <span class="Definitions">fiber arrangement</span>, <span class="Definitions">fiber length</span>, <span class="Definitions">contraction velocity</span>, <span class="Definitions">fiber type</span>, and neuromuscular factors. Before we discuss these factors, we should first distinguish between active, passive, and total muscle force. Active muscle force can be thought of as the force that is produced by the <span class="Definitions">actin</span> and <span class="Definitions">myosin</span> crossbridges, as a result of neural input; when neural input arrives at the muscle, several electromechanical processes occur, and active skeletal muscle force is produced (<span class="Figures">Figure 1</span>).
                        <table>
                            <tr>
                                <td><img src="images/musclephysiology.jpg" width="465" height="auto" style="max-width: 100%;" alt="The anatomy of a muscle shown including: I Band, A band, M Line, Sarcomere, Z Disc, H zone, actin, myosin, myfibril, muscle fiber, perimysium, fascicle, epimysium, and tendon" /></td>
                            </tr>
                            <tr>
                                <td><strong>Figure 1:</strong> Muscle structure. The actin and myosin filaments are where the muscle force is produced. Many factors relate to how effectively this force is transmitted to the end of a limb or segment.</td>
                            </tr>
                        </table>
                        <p>&nbsp;</p>
                        <p>Passive force is the force that is created by the connective tissue (e.g., the <span class="Definitions">sarcolemma</span>, <span class="Definitions">endomysium</span>, <span class="Definitions">perimysium</span>, <span class="Definitions">epimysium</span>, and muscle tendon) that also makes up part of the muscle, along with the active force producing elements of the muscle; as external and internal forces are produced, connective tissue associated with the muscle might be deformed and passive force results from the connective tissue. </p>
                        <h3>Direction of Fibers</h3>
                        <p>One factor that affects force production capability is the arrangement of the actin and myosin filaments, within the muscle fibers (<span class="Figures">Figure 2</span>). Two primary arrangements exist for muscle fibers: <span class="Definitions">series</span> and <span class="Definitions">parallel</span>. First, a series arrangement describes muscle fibers that are arranged end to end, or one after another along the long axis of the muscle. Although this arrangement is not most beneficial when it comes to force production, this arrangement does facilitate movement throughout a larger range of motion; longer muscle fibers maintain larger ranges of motion. Second, the parallel arrangement of muscle fiber not surprisingly describes muscle fibers that are arranged parallel to one another. Relative to the series arrangement, force production capability is maximized under the parallel arrangement; however, the parallel arrangement is not as conducive to range of motion as the series arrangement. As the number of parallel muscle fibers increase, force production capability also increases. In other words, muscles don’t get stronger by becoming longer. They become stronger by becoming wider, or thicker.</p>
                        <p><img src="images/fibers.jpg" width="475" height="auto" style="max-width: 100%;" alt="Fusiform and pennate muscles shown. Fusiform have fibers parallel to the tendons while pennate and bipennate have fibers angled to the tendons" /></p>
                        <p><strong>Figure 2a:</strong> <span class="Definitions">Fusiform</span> fiber arrangement (Example-Biceps brachii), <strong>2b:</strong> <span class="Definitions">Unipennate</span> fiber arrangement (Example-Extensor digitorum longus of the hand), <strong>2c:</strong> <span class="Definitions">Bipennate</span> fiber arrangement (Example-Rectus femoris).</p>
                        <p>&nbsp;</p>
                        <h3>Cross-sectional Area</h3>
                        <p>As was just implied, one factor that contributes to a muscle’s ability to produce active force is the <span class="Definitions">cross-sectional area</span>, or the area of a muscle that is perpendicular to the long axis of the muscle or the pull of the muscle force. Muscle force is proportional to this area. In theory, there are two primary means to increase muscle thickness, or cross-sectional area: <span class="Definitions">hypertrophy</span> and <span class="Definitions">hyperplasia</span>. The term hypertrophy indicates a growth in muscle fiber size that can lead to increased force production. In this context, hyperplasia indicates a proliferation of muscle cells. Generally, it is accepted that most increases in human muscle cross-sectional area are a result of muscle hypertrophy, rather than hyperplasia, although hyperplasia has been documented in a few isolated cases.</p>
                        <p> The discussion in the preceding paragraph provides a good overview os muscle size, but is over-simplified, as many muscles do not contain fibers that run exactly parallel to the long axis of the muscle, or in the direction of muscle force pull. This is because many muscle fibers are pennated, which mean that they are oriented in a direction that is not parallel to the long axis of the muscle. This also affects the force production capability of the muscle, because when these pennated muscle fibers produce active force, that force is not directed in the same direction as the long axis of the muscle. In other words, the force that pennated muscle fibers produce is not the same magnitude of force that is produced along the long axis of the muscle fiber (or in direction of the line of pull). In order to calculate the force that is calculated along the line of pull, one must multiply the cosine of the angle of pennation by the force produced by the muscle fibers. This is related to the concept of physiological cross sectional area, which is often used to estimate the force production capability of a pennated muscle. Physiological cross-sectional area is usually calculated by multiplying the cross-sectional area mentioned previously by the cosine of the pennation angle. Force production capability of a skeletal muscle is often estimated by multiplying the physiological cross-sectional area by the magnitude of force that can be produced by a certain cross-sectional area of muscle.</p>
                        <h3>Fiber Length</h3>
                        <p>Another factor that affects force production capability for skeletal muscle is fiber length. Because the basis for active muscle force production is the attachment of the myosin cross bridges to the actin filaments, there appears to be an optimal fiber length in producing skeletal muscle force. That length is the length that optimizes the myosin head overlap with the actin filaments, and this length is sometimes called the sarcomere resting length. Relative to this resting length, as the sarcomere shortens, the actin filaments may begin to overlap. For a reason that is not well understood, the myosin cross bridges do not appear to be able to attach to these overlapping actin filaments; therefore, the force production decreases. Furthermore, as the sarcomere continues to shorten, the actin and myosin filaments begin to bump into the Z-lines and additional force cannot be produced; this has been estimated to be somewhere around 60% of resting sarcomere length. Conversely, if the sarcomere lengthens beyond the resting sarcomere length, the actin myosin overlap is decreased and force production capabilities are also decreased. At some point during the lengthening process, no more actin myosin overlap occurs and the muscle is no longer able to produce active muscle force; this has been hypothesized to be somewhere near 160% of the sarcomere resting length.</p>
                        <h3>Type of Activation</h3>
                        <table align="Right" hspace="10">
                            <tr>
                                <td><img src="images/force velocity.gif" hspace="10" align="Right" width="327" height="auto" style="max-width: 100%;" alt="" /></td>
                            </tr>
                            <tr>
                                <td><p><strong>Figure 2</strong>: The force-velocity relationship of muscle.</p>
                                <p>&nbsp;</p></td>
                            </tr>
                        </table>A combination of muscle action type (<span class="Definitions">concentric</span>, <span class="Definitions">eccentric</span>, or <span class="Definitions">isometric</span>) and <span class="Definitions">action velocity</span> is also known to influence force production capability. The relationship between muscle action type and velocity, and force production capability is often described as the force-velocity relationship (<span class="GroupQuestion">Figure 2</span>). For a single muscle fiber, this relationship has two important characteristics. First, force production capability decreases as the velocity of concentric muscle actions increases. One potential explanation for this observed phenomenon is that as concentric velocity increases, the actin and myosin filaments slide by one another so quickly that some of the binding sites are missed and force production decreases. Second, force production capability increases as the velocity of eccentric muscle actions increases. This increased force production during eccentric muscle actions may be related to passive force that results from stretched, inactivated sarcomeres. Also, it has been theorized that during eccentric contractions, (1) each actin myosin crossbridge produces more force and (2) the actin and myosin filaments are able to more quickly reattach. Isometric muscle activity occurs with active muscle that is not changing length and fits right on the zero velocity of <span class="GroupQuestion">Figure 2</span>.</p>
                    <h3>Fiber Type</h3>
                    <p>Muscle fiber type affects the magnitude of force that can be produced by skeletal muscle, as well as the rate of force production. Generally, muscle fibers a classified into one of four categories: (1) <span class="Definitions">slow twitch fatigue resistant</span> (I), (2) <span class="Definitions">fast twitch fatigue resistant</span> (IIa), (3) <span class="Definitions">faster twitch fatigue resistant</span> (IIx), and (4) <span class="Definitions">fastest twitch fast fatigue</span> (IIb). Related to these categories, the power capability is least for the Type I muscle fibers, and greatest for the Type IIb muscle fibers, while the Type IIa and IIx fibers are capable of producing intermediary magnitudes of power. It is generally believed that the ability of the fast twitch muscle fibers to produce more force is due to their high contraction rates, an idea that naturally leads to the last issue to be discussed: neural factors. Additionally, although it is still inconclusive, it is generally believed that the proportion of slow or fast twitch fibers that an individual has can adapt slightly as a result of training.</p>
                    <h3>Neural Factors</h3>
                    <p>Neural factors certainly affect the ability of skeletal muscle to produce force. Two primary factors will be discussed in this context: <span class="Definitions">recruitment patterns</span> and <span class="Definitions">recruitment rates</span>. In other words, the amount of force that a muscle can produce depends on the number of motor units that are recruited and the rate at which those motor units are recruited. Recruitment patterns describe the number of motor units that can be stimulated (recruited) by the neural system. As the number of motor units that are recruited increases, the number of binding actin and myosin filaments increase, and the magnitude of active muscle force that is produced increases. It is believed that the magnitude of force that is required by the muscle affects the amount of recruitment that will occur. Also, it is generally accepted that various forms of athletic training, including resistance training, will result in more effective, or synchronized, recruitment of various motor units. In addition to this more effective motor recruitment, skeletal muscles also produce more force when more neural impulses are sent in a given amount of time. This also is believed to be affected by exercise.</p>
                    <h3>Conclusion</h3>
                    <p>Several factors have been discussed that can potentially influence the magnitude of force that will be produced by skeletal muscle, including fiber arrangement, cross-sectional area, length, type, and contraction velocity. Two neural factors have also been considered.</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                </div>

            </div>

<!-- ***Equations and Problems*** -->

            <div class="right">

                    <h3>Practice
                    </h3>
                    <p>

                        <br />
                        <div class="cqProblem">
                            <div class="main">
                                <div class="cqpanel">
                                    <div id="cqtitle">
                                        <h3>Concepts</h3>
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
        <script type="text/javascript" src="js/quizmusclemechanics.js"></script>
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

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter11intro", true);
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