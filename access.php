<?php

	    // This PHP code is from renew.php, it was all moved over to access.php just in case it is necessary
	//error_reporting(E_ALL);
//ini_set('display_errors', 'On');
//set_error_handler("var_dump");
    // Import PHPMailer classes into the global namespace
// These must be at the top of your script, not inside a function
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Load Composer's autoloader
require 'php/vendor/autoload.php';


	    // First we execute our common code to connection to the database and start the session
	    require("login/common.php");
	    include ("ChromePhp.php");


//foreach (array_keys($_SESSION['user']) as $key) {
	//echo($key);
//};

    // This if statement checks to determine whether the registration form has been submitted
	    // If it has, then the registration code is run, otherwise the form is displayed
	    if(!empty($_POST))
	    {
			//Check payment code
			$codequery = "SELECT * FROM Codes WHERE Code = :paymentcode";
			$query_params = array(
	            ':paymentcode' => $_POST['paymentcode']
	        );

			//Tell database payment code has been used.
			try
	        {
				$stmt = $db->prepare($codequery);
				$stmt->execute($query_params);
				$result = $stmt->setFetchMode(PDO::FETCH_ASSOC);
				$row = $stmt->fetch();
				if ($row==0) {
					die("Invalid code: Please try again");
				}
				if ($row['used']==1) {
					die("Code previously used.  Please go back and try again.");
				}
				else
				{
					$updatequery = "UPDATE Codes SET Used = 1 WHERE Code = :paymentcode";
					$stmt = $db->prepare($updatequery);
					$stmt->execute($query_params);
				}

	        }
	        catch(PDOException $ex)
	        {
	            die("Failed to run query.");
	        }


		//Tell database user has renewed, and add new access code

		//Ensure that the user renews for a full year more
		//$date = date("Y-m-d");

		  $existingregdate = strtotime($_SESSION['user']['Register_Date']);//2019-01-01
		  $todaydate = strtotime(date('Y-m-d'));//2019-04-14
		  $secs = $todaydate - $existingregdate;// == <seconds between the two times>
		  if($secs >= 31536000) //This is the number of seconds in a year
		  {
		    $date = date("Y-m-d");
		  }
		  else {
		    $date = date("Y-m-d",strtotime("+1 years", $existingregdate));
		  }


		$updatequery = "UPDATE Users SET Payment_Code = :paymentcode, Register_Date = :regdate WHERE Username = :username";
		$query_params = array(':username' => $_SESSION['user']['Username'], ':paymentcode' => $_POST['paymentcode'], ':regdate' => $date);
		$stmt = $db->prepare($updatequery);
		$stmt->execute($query_params);

		//Sort of a temporary fix to get it to redirect back to index.php
	  	$_SESSION['user']['Register_Date'] = $date;

		//Used to find the expiration date in order to mail user this date below
		$expirationdate = $_SESSION['user']['Register_Date'];






	        // This redirects the user back to the login page after they register
	        header("Location: index.php");

	        // Calling die or exit after performing a redirect using the header function
	        // is critical.  The rest of your PHP script will continue to execute and
	        // will be sent to the user if you do not die or exit.
	        die("Your account has been renewed for on year.  Click <a href='http://biomechanics.byu.edu/onlinebook/login/login.php'>here</a> to login.");
	    }

	?>


	<!DOCTYPE html>
	<html lang="en">


	    <head>


	    <title>Access</title>


		<meta charset="UTF-8">
	    <meta http-equiv="X-UA-Compatible" content="IE=edge">
	    <meta name="viewport" content="width=device-width, initial-scale=1">


	    <link href="css/style.php" rel="stylesheet" type="text/css" />
		<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">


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
			}

	.box {
	    width: 30px;
	    height: 30px;
		display: table-cell;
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
			<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement</div>
			<p>Account Access</p>
			<div w3-include-html="navbarcss.html"></div>
	    </div>


		<div class="left">


			<!--Instead of using the words: "Your account access will expire in ... days" directly in the html,
			    We're going to put this down below and change the statement depending on number of days left. -->


			<!--<p>Your account access will expire in <div id="acctinfo"></div> days.</p> -->


	        	<!-- Commenting out this line below because combining renew.php and access.php, no need for a link to renew.php -->


	   		<!-- <p><a href="renew.php">Renew Now</a></p> -->

			<p><div id="acctinfo"></div></p>


		 	<p>Update your access code to renew access:</p>


		 	<form action="access.php" method="post">
		   		Access Code (To purchase a code, please go to: <a href="http://creativeworks.byu.edu/codes/Default.aspx" target="_blank">http://creativeworks.byu.edu/codes/Default.aspx</a>):<br />
		   		Codes last for 12 months.<br>

				<input type="text7" name="paymentcode" value="" />


				<br /><br />


					Please contact support at <a href="mailto:biomech@byu.edu">biomech@byu.edu</a> with any questions.<br></br>


				<input type="submit" value="Renew" id="button" style="color: #D8F2F0; background-color: #0F2D40; border: none; padding: 8px 30px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px;" />
		    	</form>




		</div>
		</div>


	<p>&nbsp;</p>
	<p>&nbsp;</p>




	            <div class="footer">
	                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
	                    </p>
	                </div>


	    </div>




	   <script src="js/jquery-1.11.3.min.js"></script>
	<script>w3.includeHTML();</script>


	    </body>
	</html>


	<?php


	//ChromePhp::log('hello world');
	//ChromePhp::log($_SERVER);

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
	$date1 = strtotime($_SESSION['user']['Register_Date']);
	$date2= strtotime(date('Y-m-d'));
	$secs = $date2 - $date1;// == <seconds between the two times>
	$diff = 365 - $secs / 86400;

	// In order to prvent Expiration Date to be a negative number, this if statement will catch negative
	//    numbers and simply change them to say: Expired.

	if($diff < 0)
	{
	  $divString = "<script>document.getElementById('acctinfo').innerHTML = '" . "Account Expired." . "'</script>";
	}
	elseif($diff > 0)
	{
	  $divString = "<script>document.getElementById('acctinfo').innerHTML = '" . "Your account access will expire in " . $diff . " days." . "'</script>";
	}
	else
	{
	  $divString = "<script>document.getElementById('acctinfo').innerHTML = '" . "Your account access will expire in " . $daysRemaining . " Days, " . $hoursRemaining . " Hours, " . $minutesRemaining . " Minutes, " . $secondsRemaining . " Seconds. " . "'</script>";
	}

	echo($divString);

	?>
