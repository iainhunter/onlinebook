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
    <title>Sample Problems</title>
	
	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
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
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement</div>
		<p>Sample Problems</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
        <h3>Sample Problems</h3>
		<p>Chapter 1: Forces (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 1 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 1 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 2: Linear Kinematics (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 2 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 2 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 3: Projectile Motion (<a class="LNKCrosslink" href="sampleproblems/Sample Questions chapter 3 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample Questions chapter 3 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 4: Linear Kinetics (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 4 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 4 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 5: Work, Power, and Energy (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 5 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 5 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 6: Torques and Center of Mass (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 6 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 6 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 8: Angular Kinematics (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 8 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 8 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 9: Angular Kinetics (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 9 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 9 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 10: Fluid Mechanics (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 10 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 10 with answers.pdf">with solutions</a>)</p>
		<p>Chapter 14: Injury Mechanics (<a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 14 without answers.pdf">without solutions</a>, <a class="LNKCrosslink" href="sampleproblems/Sample questions chapter 14 with answers.pdf">with solutions</a>)</p>
		<p>&nbsp;</p>

                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
            </div>

<!-- ***Equations and Problems*** -->

          
                </div>
<p>&nbsp;</p>
<p>&nbsp;</p>
            </div>
</div>
<hr>
            <div class="footer">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
            </div>
            
        </div>
    </div>


    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/jquery-1.11.3.min.js"></script>
    <script src="js/bootstrap.js"></script>
    <script type="text/javascript" src="js/quizforces.js"></script>
    <script>w3.includeHTML();</script>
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