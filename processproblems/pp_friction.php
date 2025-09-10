<?php 

    // First we execute our common code to connection to the database and start the session 
    require("../login/common.php"); 
     
    // At the top of the page we check to see whether the user is logged in or not 
    if(empty($_SESSION['user'])) 
    { 
        // If they are not, we redirect them to the login page. 
        header("Location: ../login/login.php"); 
         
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

    <title>Process Problems</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link href="../css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
<script src="js/movediv.js"></script>
	<script src="js/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	
	<style>
			.grid-container  {
			grid-template-areas: 'header' 
			'left'  
			'footer';
		}
		h3 { margin-top: 70px; }
			
		.problem {
			z-index: 1;
			position: absolute;
			width: 300px;
			height: 400px;
			left: 0px;
			background: blue;
			vertical-align: top;
			padding: 12px;
		}
		.knownvalues {
			z-index: 0;
			position: absolute;
			width: 300px;
			height: 400px;
			left: 300px;
			background: yellow;
			vertical-align: top;
			padding: 12px;
		}
		.equations {
			z-index: 0;
			position: absolute;
			width: 300px;
			height: 400px;
			left: 600px;
			background:#07BB00;
			vertical-align: top;
			padding: 12px;
		}
		.footer {
			position: absolute;
			top: 900px;
		}
		#known {
			top: 0px; 
			vertical-align: top;
		}
		#container {
		  width: 900px;
		  height: 600px;
		  position: absolute;
		  background: #CCCCCC;
			z-index: 0;
		}
		#valWeight {
		  position: absolute;
		  font-weight: bold;
		  z-index: 10;
		}
		#valCoef {
		  position: absolute;
		  font-weight: bold;
		  z-index: 10;
		}	
		#valFriction {
		  position: absolute;
		  font-weight: bold;
		  z-index: 10;
		}	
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
		<img align="left" src="../images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Process Problems</p>
		<div id="menubar"></div><font size="-4"><p>&nbsp;</p></font>
    </div>
	
	<div class="left">
		
		<div id="container">
			<!--  Problem  -->
			<div class="problem">
				<h3>Problem</h3>
				<p>David is trying to slide a <span onclick="moveToValues(this.id, 'Weight: 100lb<br>Weight: 445N<br>Mass: 45.45kg<br>')" id="valWeight">100lb</span><b>100lb</b> box across a room. How much horizontal <span id="valFriction" onClick="moveToValues(this.id, 'Need to find: Friction<br>')">force</span> <b>force</b> will be needed to start sliding this box if the coeficient of static friction bewteen the box and the ground is <span onclick="moveToValues(this.id, 'Coef of static friction: 0.27<br>')" id="valCoef">0.27</span><b>0.27</b>?</p>
			</div>
			
			<!--  Known Values  -->
			<div class="knownvalues"><h3>Known Values</h3>
				<span id="known"></span>
			</div>
						
			<!--  Equations  -->
			<div class="equations"><h3>Potential Equations</h3>
				<span id="equationlist"></span>
			</div>
		</div>
	</div>

	<div class="footer">
		<hr>
		<p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://18.220.164.19/">BYU Biomechanics</a>
		</p>
    </div>
</div>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/jquery-1.11.3.min.js"></script>
    <script src="js/bootstrap.js"></script>
    <script>w3.includeHTML();</script>
	
	<script type="text/javascript">


    
	
</script>
	
    <script>
 $.ajax({
		type: "GET",
		url: "http://18.220.164.19/onlinebook/php/getcourse.php",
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
                url: "http://18.220.164.19/onlinebook/php/getaccounttype.php",
                success: function(data){
                    accounttype = data;
                    if (accounttype=="Teacher") {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='../navbarteacher.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    else if (accounttype=="TA")
					{
						document.getElementById('menubar').innerHTML = "<div w3-include-html='../navbarta.html?v=1.1'></div>";
                        w3.includeHTML();
					}
					else
                    {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='../navbarcss.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    return;
                }
            });
            
            </script>
</body>

</html>
