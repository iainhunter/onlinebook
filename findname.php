<?php 

    // First we execute our common code to connection to the database and start the session 
    require("login/common.php"); 
     
    // At the top of the page we check to see whether the user is logged in or not 
    if(empty($_SESSION['user'])) 
    { 
	
	error_reporting(E_ALL | E_WARNING | E_NOTICE);
ini_set('display_errors', TRUE);


flush();

        // If they are not, we redirect them to the login page. 
        header("Location: http://biomechanics.byu.edu/wheresmymission/login/login.php"); 
         
        // Remember that this die statement is absolutely critical.  Without it, 
        // people can view your members-only content without logging in. 
        die("Redirecting to http://biomechanics.byu.edu/wheresmymission/login/login.php"); 
    } 
     
    // Everything below this point in the file is secured by the login system 
     
    // We can display the user's username to them by reading it from the session array.  Remember that because 
    // a username is user submitted content we must use htmlentities on it before displaying it to the user. 
?>


<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Where's My Mission?</title>


<!-- Bootstrap -->
<link href="css/bootstrap.css" rel="stylesheet">

<!-- HTML5 shim and Respond.js for IE8 support of HTML5 elements and media queries -->
<!-- WARNING: Respond.js doesn't work if you view the page via file:// -->
<!--[if lt IE 9]>
      <script src="https://oss.maxcdn.com/html5shiv/3.7.2/html5shiv.min.js"></script>
      <script src="https://oss.maxcdn.com/respond/1.4.2/respond.min.js"></script>
    <![endif]-->
</head>
<body>


      
<div id="headline">
    <div class="container-fluid">
      <div class="row">
        <div class="col-md-6 col-md-offset-3">   <!-- Title -->
          <h1 class="text-center">Where's My Mission?</h1>
        </div>
      </div>
    </div>

  <hr>
  <div class="row">
    <div class="text-justify col-sm-4">  <!-- Search Form -->
        <form>
        Enter at least one of the following search terms of the missionary your want to guess for.<br><br>
            First Name: <input style="color:#333333" type="text" id="firstname" name="text" width="120"><br><br>
            Last Name: <input style="color:#333333" type="text" id="lastname" name="text" width="120"><br><br>
            Username: <input style="color:#333333" type="text" id="username" name="text" width="180"><br><br>


            <button type="button" id="button" name="button" onClick="showUser(document.getElementById('firstname').value,document.getElementById('lastname').value,document.getElementById('username').value)">Find User</button><br><br>
			<br>
        </form> 
        <div id="txtUser"><b></b></div>  <!-- Display results -->
<hr>
    </div>

    <div class="col-sm-4 text-left"> <!-- Other buttons -->
     <form style="width: 300px" action="/wheresmymission/login/edit_account.php">
    <button onclick="window.location.href='login/edit_account.php'">Edit My Account</button> <br><br>
    <button onclick="window.location.href='login/logout.php'">Logout</button> <br><br>
</form>
  
  <div class="row">
    <div class="text-center col-md-6 col-md-offset-3">
      <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; Where's My Mission</p>
    </div>
  </div>
  <hr>
</div>
</div>
<!-- jQuery (necessary for Bootstrap's JavaScript plugins) --> 
<script src="js/jquery-1.11.3.min.js"></script>

<!-- Include all compiled plugins (below), or include individual files as needed --> 
<script src="js/bootstrap.js"></script>

<script>  //Find User

function showUser(firstname, lastname, username) {
    if (firstname == "" && lastname == "" && username =="") {
        document.getElementById("txtUser").innerHTML = "";
        return;
    } else { 
        if (window.XMLHttpRequest) {
            // code for IE7+, Firefox, Chrome, Opera, Safari
            xmlhttp = new XMLHttpRequest();
        } else {
            // code for IE6, IE5
            xmlhttp = new ActiveXObject("Microsoft.XMLHTTP");
        }
        xmlhttp.onreadystatechange = function() {
            if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                document.getElementById("txtUser").innerHTML = xmlhttp.responseText;
            }
        };
        xmlhttp.open("GET","searchuser.php?q1="+firstname+"&q2="+lastname+"&q3="+username,true);
        xmlhttp.send();
    }
}

function process(idstring, rownum)
{
	var IdValue = "pinnumber" + rownum;
	var testpin = "False";
	var xhttp; 
	if (idstring == "") {
		return;
	}
	xhttp = new XMLHttpRequest();
	xhttp.onreadystatechange = function() {
		if (xhttp.readyState == 4 && xhttp.status == 200) {
		testpin = JSON.parse(xhttp.responseText);
		}
	};
	xhttp.open("GET", "testpin.php?q1="+idstring+"&q2="+document.getElementById(IdValue).value, false);
	xhttp.send();

	if (testpin == "True") {		
		var url="http://biomechanics.byu.edu/wheresmymission/map.php?id=" + idstring;
		location.href=url;
		return false;
	}
	else
	{
		alert("Incorrect pin number");
	}
}
</script>
</body>
</html>
