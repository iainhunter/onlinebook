<?php

    // First we execute our common code to connection to the database and start the session
    require("login/common.php");
     include ("ChromePhp.php");

    // //ChromePhp::log("GOT HERE");

    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {

       // //ChromePhp::log("BACK TO LOGIN FOR YOU");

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

   // //ChromePhp::log("Test");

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

 	//if((empty($_SERVER["HTTPS"]) || $_SERVER["HTTPS"] !== "on"))
	 //{
    //header("Location: https://" . $_SERVER["HTTP_HOST"] . $_SERVER["REQUEST_URI"]);
	//    exit();
	 //}

?>

<!DOCTYPE html>
<html lang="en"><head>

<title>Biomechanics Mediabook</title>

    <link href="css/style.php?v=1.1" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">

	<script src="js/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
    <script src="../js/jquery-1.11.3.min.js"></script>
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

	<script>
		var getUrl = window.location;
		var baseUrl = getUrl .protocol + "//" + getUrl.host + "/" + getUrl.pathname.split('/')[1];
		console.log(baseUrl);
		if (baseUrl=="http://biomechanics.byu.edu/onlinebook/index.php" || baseUrl=="http://biomechanics.byu.edu/onlinebook") {window.location.href = "https://biomechanics.byu.edu/onlinebook/index.php";}
	</script>
	
<!--    Header    -->
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Created by: Iain Hunter, Matthew Seeley, &amp; Sarah Ridge</p>

        <div id="menubar"></div>
		
    </div>

	<div class="left">

    <img src="images/leo.jpg" align="center" alt="" width="800" height="auto" style="max-width:100%;"/>
    <p>At the end of this course, students will have an increased understanding of basic mechanical principles and how they apply to human motion.<br>
      Specific topics</p>
    <ul>
    <li>Force</li>
    <li>Torque</li>
    <li>Center of mass</li>
    <li>Linear and angular motion</li>
    <li>Fluid mechanics</li>
    <li>Mechanical characteristics of muscles and bones</li></ul>
    </div>
  </div>
  <hr>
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
<script src="../js/jquery-1.11.3.min.js"></script>
<script src="../js/bootstrap.js"></script>
<script>w3.includeHTML();</script>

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
