<?php

    // First we execute our common code to connection to the database and start the session 
    require("../login/common.php"); 
    include ("../ChromePhp.php");

	//ChromePhp::log("Hello19"); 

    // This variable will be used to re-display the user's username to them in the 
    // login form if they fail to enter the correct password.  It is initialized here 
    // to an empty value, which will be shown if the user has not submitted the form. 
    $submitted_username = ''; 
     
    // This if statement checks to determine whether the login form has been submitted 
    // If it has, then the login code is run, otherwise the form is displayed 
    if(!empty($_POST)) 
    { 
        // This query retreives the user's information from the database using 
        // their username. 
    
        $query = " 
            SELECT 
                id, 
				uniqueid,
                username, 
                password, 
                salt,
                fname,
                lname,
                email,
				register_date,
				paid
            FROM users 
            WHERE 
                username = :username or email = :username
        "; 
            
        
        // The parameter values 
        $query_params = array( 
            ':username' => $_POST['username'] 
        ); 
         
        try 
        { 
            // Execute the query against the database 
            $stmt = $db->prepare($query); 
            $result = $stmt->execute($query_params); 
        } 
        catch(PDOException $ex) 
        { 
            // Note: On a production website, you should not output $ex->getMessage(). 
            // It may provide an attacker with helpful information about your code.  
            die("Failed to run query."); 
        } 
         
        // This variable tells us whether the user has successfully logged in or not. 
        // We initialize it to false, assuming they have not. 
        // If we determine that they have entered the right details, then we switch it to true. 
        $login_ok = false; 
         
        // Retrieve the user data from the database.  If $row is false, then the username 
        // they entered is not registered. 
        $row = $stmt->fetch(); 
		
		
		//Check date of purchase
		$regdate = strtotime($row['register_date']);
		$days = 366 - (time() - $regdate)/24/3600;
		//ChromePhp::log("Days left on purchase code: " . intval($days));
		if ($days<0) {
			$updatequery = "UPDATE Users SET paid = 0 WHERE username = :username";
			$stmt = $db->prepare($updatequery);
			$stmt->execute($query_params);
		}
		
		
        if($row) 
        { 
            // Using the password submitted by the user and the salt stored in the database, 
            // we now check to see whether the passwords match by hashing the submitted password 
            // and comparing it to the hashed version already stored in the database. 
            $check_password = hash('sha256', $_POST['password'] . $row['salt']); 
            for($round = 0; $round < 65536; $round++) 
            { 
                $check_password = hash('sha256', $check_password . $row['salt']); 
            } 
             
		
			$login_ok=false;
            if($check_password === $row['password']) 
            { 
				// If they do, then we flip this to true as long as paid = 1
				if ($row['paid']==1) {
					$login_ok = true; 
				}
				if ($row['paid']==0) {  //remove this after setting up payments
					$login_ok = false; 
					echo '<script language="javascript">';
					$msg = "Your code expired on: " . $row['register_date'] . ". Please purchase another year at: https://booklist.byu.edu/Home/Mybooklist";
					echo 'alert("' . $msg . '")';
					echo '</script>';
				}
            } 
        } 
         

		
        // If the user logged in successfully, then we send them to the private members-only page 
        // Otherwise, we display a login failed message and show the login form again 
        if($login_ok) 
        { 
            // Here I am preparing to store the $row array into the $_SESSION by 
            // removing the salt and password values from it.  Although $_SESSION is 
            // stored on the server-side, there is no reason to store sensitive values 
            // in it unless you have to.  Thus, it is best practice to remove these 
            // sensitive values first. 
            unset($row['salt']); 
            unset($row['password']); 
            
	
            // This stores the user's data into the session at the index 'user'. 
            // We will check this index on the private members-only page to determine whether 
            // or not the user is logged in.  We can also use it to retrieve 
            // the user's details. 
            $_SESSION['user'] = $row; 
            			
            // Redirect the user to the private members-only page. 
            header("Location: ../index.php"); 
            die("Redirecting to: index.php"); 
        } 
        else 
        { 
            if ($row['paid']==1) {
			// Tell the user they failed 
            echo '<script language="javascript">';
			//if ($row['paid']==0) {
				//echo 'alert("Please purchase a code.")';
			//} else {
				echo 'alert("Invalid username or password. Please try again.")';
			//}
			echo '</script>';
             
            // Show them their username again so all they have to do is enter a new 
            // password.  The use of htmlentities prevents XSS attacks.  You should 
            // always use htmlentities on user submitted values before displaying them 
            // to any users (including the user that submitted them).  For more information: 
            // http://en.wikipedia.org/wiki/XSS_attack 
            $submitted_username = htmlentities($_POST['username'], ENT_QUOTES, 'UTF-8'); 
			}
        } 
		

    }
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Physics of Human Movement</title>

<link href="https://fonts.googleapis.com/css?family=Corben:bold" rel="stylesheet" type="text/css">
<link href="https://fonts.googleapis.com/css?family=Nobile" rel="stylesheet" type="text/css">
<link rel="stylesheet" href="../fonts/css/font-awesome.css">
<link href="../css/bootstrap.css" rel="stylesheet">
<script src="https://www.w3schools.com/lib/w3.js"></script>
</head>
<body>

<!--    Header    -->
<div class="container-fluid">
  <div class="row" style="background-color: #194759;" >
    <div class="text-left col-sm-12">
    <img align="left" src="../images/wcmarathon.png" width="139" height="140" alt=""/><img src="../images/header.png" width="732"  valign="middle" height="auto" style="max-width: 100%" alt=""/>
    	<p><font size="+1" color="#DFF2F2">Created by: Iain Hunter, Matthew Seeley, &amp; Sarah Ridge</font></p>
    </div>
  </div>
 </div>


  <div class="container">
  <div class="row">
            <div class="text-justify col-sm-3">
            <!-- Login Form -->
            <form action="loginnew.php" class="form" method="post">
                <h1>Login</h1>Username:<br>
                <input name="username" style="color:#333333" type="text"><br>
                <br>
                Password:<br>
                <input name="password" style="color:#333333" type="password" value=""><br>
                <br>
                <input id="button" type="submit" value="Login"
                style="color: #D8F2F0;
				background-color: #0F2D40;
    			border: none;
    			padding: 8px 30px;
    			text-align: center;
    			text-decoration: none;
    			display: inline-block;
    			font-size: 16px;"><br>
                <br>
            </form>
            
            <button onclick="window.location.href='register.php'">Register</button><br>
                <br>
                <button onclick="window.location.href='forgot_password.php'"
                style="line-height: 100%">Forgot Password</button>
        </div>
        <p>&nbsp;</p>
        <div class="text-justify col-sm-9">  
     	
    <img src="../images/leo.jpg" align="center" alt="" width="800" height="auto" style="max-width:100%;"/>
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
  <hr>
<p>&nbsp;</p>

  <div class="row">
    <div class="text-center col-md-6 col-md-offset-3">
      <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://18.220.164.19" >BYU Biomechanics</a></p>
    </div>
  </div>
  <hr>
</div>

<!-- jQuery (necessary for Bootstrap's JavaScript plugins) --> 
<script src="js/jquery-1.11.3.min.js"></script>
<script src="js/bootstrap.js"></script>
<script>w3.includeHTML();</script>

</body>
</html>