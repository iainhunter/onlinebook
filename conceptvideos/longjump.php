<?php

    // First we execute our common code to connection to the database and start the session 
    require("../login/common.php"); 
     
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
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    
	<title>Glossary</title>
   
    <link href="../css/glossary.css" rel="stylesheet" type="text/css" />
    <link href="../css/dictionary.css" rel="stylesheet" type="text/css" />
    <link href="../css/style.css" rel="stylesheet" type="text/css" />
    <link href="../css/booklayout.css" rel="stylesheet" type="text/css" />
    <link href="https://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    <link href="../css/bootstrap.css" rel="stylesheet">
    <script src="https://www.w3schools.com/lib/w3.js"></script>

<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'UA-109277761-1');
</script>
</head>


<body>
    <div class="container-fluid">
        <div class="row" style="background-color: #194759;">
            <div class="text-left col-sm-12">
                <img align="left" src="../images/wcmarathon.png" width="139" height="140" alt="" /><img src="../images/header.png" width="732" height="70" alt="" />
                <p><font size="+3" color="#DFF2F2">Concept Video: Long Jump</font>
                </p>
            </div>
        </div>
    </div>

<div w3-include-html="../navbar.html"></div>
   
    <div class="container-fluid">

        <div class="row">
            <div class="text-left col-sm-12">

				<div class="ignore-css">
					<iframe width="590" height="475" src="https://edpuzzle.com/embed/assignments/5afb5497d3dbef71f951d3d5/watch" frameborder="0" allowfullscreen></iframe>
				<div>
					

			</div>
		</div>
	</div>

<script src="../../js/jquery-1.11.3.min.js"></script>
<script src="../../js/bootstrap.js"></script>
<script>w3.includeHTML();</script>

</body>
</html>
