<?php 

    // First we execute our common code to connection to the database and start the session 
    require("../login/common.php"); 
     
    // We remove the user's data from the session 
    unset($_SESSION['user']); 
     
    // We redirect them to the login page 
    header("Location: login.php"); 
    die("Redirecting to: login.php");
	
	?>
    
    
    <html>
    <head>
    link rel="stylesheet" type="text/css" href="../css/login_style.css">
    </head>
    <body>
    <body>
    </html>