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
    <title>Account Connection</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probprojectiles.js"></script>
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
    
    function clearform() {
            document.getElementById("attachform").reset();
        }
</script>
</head>

<body onload="clearform();">
<div class="grid-container">
<!--    Header    -->
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Created by: Iain Hunter, Matthew Seeley, &amp; Sarah Ridge</p>

        <div id="menubar"></div>
        
    </div>
	
	<div class="left">
        <h3>Attach Account</h3>
    
    If your instructor provided a code for this course, please paste it into the box below and click "Submit". Not all courses require this.<br>
        <br>
        
<form action="attachcourse.php" id="attachform" method="post">
    <input id="text1" type="text" name="code" size="40" value="" />
    <br /><br>
    <input type="submit" value="Submit" id="button" style="color: #D8F2F0; background-color: #0F2D40; border: none; padding: 8px 30px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px;" /><br><br>
</form><br><br>
    <div id="output"></div>
        </div>
    
    <div class="footer">
        <hr>
        <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
    </div>
<script src="js/jquery-1.11.3.min.js"></script>
<script src="js/bootstrap.js"></script>
<script>w3.includeHTML();</script>
        
<script>function detachcourse() {
    $.ajax({
		type: "GET",
		url: "php/detachcourse.php",
		success: function(data){
            document.getElementById('output').innerHTML = data;
            document.getElementById('txtCourse').innerHTML = "";
			return;
		}
	});
}</script>
        
    <script>
 $.ajax({
		type: "GET",
		url: "php/getcourse.php",
		success: function(data){
			document.getElementById('txtCourse').innerHTML = data;
            if (data != "") {document.getElementById('output').innerHTML = "Your account is currently connected with " + data + " <button onclick='detachcourse()' style='color: #D8F2F0; background-color: #0F2D40; border: none; padding: 8px 30px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px; '>Detach</button>"
                            }
            else
                {
                    document.getElementById('output').innerHTML = "Your account is not connected with a course yet.";
                }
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
                    else
                    {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarcss.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    return;
                }
            });
        
        
            </script>
<?php
    require("login/common.php"); 
    // Create connection
        
	$conn = mysqli_connect($servername, $username, $password, $dbname);

if (!$conn) {
	die('Could not connect: ' . mysqli_error($conn));
}

if(!empty($_POST))
    {
        if($_POST['code']=="")
        {
            //Output info
            $data = $_SESSION['user']['Username'];
            $sql = "SELECT CourseCode, Course FROM Users WHERE username = '" . $data . "'";
            $result = $conn->query($sql);
            if ($result->num_rows > 0) {
                // output data of each row
                while($row = $result->fetch_assoc()) {
                    $txtCourseName = $row["Course"];
                   echo "Your account is currently connected with " . $txtCourseName . ".";
                }
            } else {
                echo "Your account is currently not connected to a specific course.";
            }
        }
        else
        {
            $conn = mysqli_connect($servername, $username, $password, $dbname);

            if (!$conn) {
                die('Could not connect: ' . mysqli_error($conn));
            }
            $data = $_SESSION['user']['Username'];
    
            //Get coursename matched to code
            $sql = "SELECT CourseName FROM Courses WHERE CourseCodename = '" . $_POST['code'] ."'";
            $coursecode = $_POST['code'];
            $result = $conn->query($sql);
                        
            if ($result->num_rows > 0) {
                // output data of each row
                
                while($row = $result->fetch_assoc()) {
                    $txtCourseName = $row["CourseName"];
                    //Add to Users
                    $sql = "UPDATE `Users` SET `Course`=\"" . $txtCourseName . "\", `CourseCode`=\"" . $coursecode . "\" WHERE Username='" . $data . "'";
                    
                    $result = $conn->query($sql);

                    echo "<script>document.getElementById('output').innerHTML = \"Your account is now connected with $txtCourseName <button onclick='detachcourse()' style='color: #D8F2F0; background-color: #0F2D40; border: none; padding: 8px 30px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px; '>Detach</button>\";</script>";
                    echo "<script>document.getElementById('txtCourse').innerHTML = \"" . $txtCourseName . "\";</script>";
                }
            } 
            else 
            {
                echo "Invalid code. Please try another code.";
            }
            
           

        }
     $_POST['code']="";
    }

    mysql_close($conn);
    
    ?>
        
</body>
</html>