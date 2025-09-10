<?php


    // First we execute our common code to connection to the database and start the session
    require("login/common.php");
	include("ChromePhp.php");

    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {
        // If they are not, we redirect them to the login page.
        header("Location: login/login.php");

        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die($_SESSION['user']);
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
    // a username is user submitted content we must use htmlentities on it before displaying it to the user.
?>

<!DOCTYPE html>
<html lang="en">

    <head>

    <title>Customize</title>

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
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Customize</p>
		<div id="menubar"></div>
    </div>

	<div class="left">


<form action="customize.php" method="post">
  <div style="width: 100%; display: table;">
	  
	  		Choose your preference for activity used in the introductions for each chapter.  "Default" will have a variety of activities.  Content is being added regularly.<br>

	  

  <input type="radio" name="contentchoice" id="default" value="0"> Default<br>
  <input type="radio" name="contentchoice" id="track" value="14"> Track &amp; Field<br>
  <input type="radio" name="contentchoice" id="soccer" value="10"> Soccer<br>  
  <input type="radio" name="contentchoice" id="football" value="5"> Football<br><br>

<script>
	  if ("<?php echo $_SESSION['user']['contentchoice'] ?>" == "0") { document.getElementById('default').checked = true;}
	  if ("<?php echo $_SESSION['user']['contentchoice'] ?>" == "5") { document.getElementById('football').checked = true;}
	  if ("<?php echo $_SESSION['user']['contentchoice'] ?>" == "10") { document.getElementById('soccer').checked = true;}
	  if ("<?php echo $_SESSION['user']['contentchoice'] ?>" == "14") { document.getElementById('track').checked = true;}
	console.log("<?php echo $_SESSION['user']['contentchoice'] ?>");
</script>
	  		  
Choose the color scheme you would like for the book, then click or tap submit.<br>
<div style="background-color: #838383; padding-top: 20px;">
	<label style="cursor:pointer;"><div style="display: table-row height: 30px"><div style="padding-left: 5px; display: table-cell;"><input id="Color1" type="radio" name="colors" value="0">
	</div>
		
		 <div class="box" style="background-color: #0F2D40;"> </div><div class="box" style="background-color: #194759;"> </div><div class="box" style="background-color: #296B73;"> </div> <div class="box" style="background-color: #3E8C84;"> </div><div class="box" style="background-color: #D8F2F0;"> </div><br></div></label>
	  
	<label style="cursor:pointer;"><div style="display: table-row height: 30px"><div style="padding-left: 5px; display: table-cell;"><input id="Color2" type="radio" name="colors" value="1"></div>
		<div class="box" style="background-color: #131A40;"> </div><div class="box" style="background-color: #2142A6;"> </div><div class="box" style="background-color: #3359A6;"> </div> <div class="box" style="background-color: #738CBF;"> </div><div class="box" style="background-color: #C2D7F2;"> </div><br></div></label>

	<label style="cursor:pointer;"><div style="display: table-row height: 30px"><div style="padding-left: 5px; display: table-cell;"><input id="Color3" type="radio" name="colors" value="2"></div>
		<div class="box" style="background-color: #071826;"> </div><div class="box" style="background-color: #164059;"> </div><div class="box" style="background-color: #567D8C;"> </div> <div class="box" style="background-color: #F2F2F0;"> </div><div class="box" style="background-color: #F2E3D5;"> </div><br></div></label>

	<label style="cursor:pointer;"><div style="display: table-row height: 30px"><div style="padding-left: 5px; display: table-cell;"><input id="Color4" type="radio" name="colors" value="3"></div>
		<div class="box" style="background-color: #111111;"> </div><div class="box" style="background-color: #283032;"> </div><div class="box" style="background-color: #808285;"> </div> <div class="box" style="background-color: #B6B8BB;"> </div><div class="box" style="background-color: #dddddd;"> </div><br></div></label>

	<label style="cursor:pointer;"><div style="display: table-row height: 30px"><div style="padding-left: 5px; display: table-cell;"><input id="Color5" type="radio" name="colors" value="4"></div>
		<div class="box" style="background-color: #0D0D0D;"> </div><div class="box" style="background-color: #161A26;"> </div><div class="box" style="background-color: #8C5656;"> </div> <div class="box" style="background-color: #D9B7B0;"> </div><div class="box" style="background-color: #E9E9E9;"> </div><br></div></label>

	<label style="cursor:pointer;"><div style="display: table-row height: 30px"><div style="padding-left: 5px; display: table-cell;"><input id="Color6" type="radio" name="colors" value="5"></div>
		<div class="box" style="background-color: #010A26;"> </div><div class="box" style="background-color: #E83338;"> </div><div class="box" style="background-color: #011640;"> </div> <div class="box" style="background-color: #B6D6F2;"> </div><div class="box" style="background-color: #FFFFFF;"> </div><br></div></label>
	  
	<label style="cursor:pointer; width: 500px;"><div style="display: table-row height: 30px"><div style="padding-left: 5px; display: table-cell;"><input id="Color7" type="radio" name="colors" value="6"></div>
		<div class="box" style="background-color: #003366;"> </div><div class="box" style="background-color: #111111;"> </div><div class="box" style="background-color: #003366;"> </div> <div class="box" style="background-color: #ffffff;"> </div><div class="box" style="background-color: #ffffff;"> </div><div style="background-color: #838383; width: 140px; padding-left: 18px;">High contrast</div></div></label>
	<br>
</div>
	
	<script>
	  if ("<?php echo $_SESSION['user']['Colors'] ?>" == "#0F2D40,#194759,#296B73,#3E8C84,#D8F2F0") { document.getElementById('Color1').checked = true;}
	  if ("<?php echo $_SESSION['user']['Colors'] ?>" == "#131A40,#2142A6,#3359A6,#738CBF,#C2D7F2") { document.getElementById('Color2').checked = true;}
	  if ("<?php echo $_SESSION['user']['Colors'] ?>" == "#071826,#164059,#567D8C,#F2E3D5,#F2F2F0") { document.getElementById('Color3').checked = true;}
	  if ("<?php echo $_SESSION['user']['Colors'] ?>" == "#111111,#283032,#808285,#B6B8BB,#dddddd") { document.getElementById('Color4').checked = true;}
	  if ("<?php echo $_SESSION['user']['Colors'] ?>" == "#0D0D0D,#161A26,#8C5656,#D9B7B0,#E9E9E9") { document.getElementById('Color5').checked = true;}
	  if ("<?php echo $_SESSION['user']['Colors'] ?>" == "#010A26,#E83338,#011640,#B6D6F2,#FFFFFF") { document.getElementById('Color6').checked = true;}
	  if ("<?php echo $_SESSION['user']['Colors'] ?>" == "#003366,#111111,#003366,#ffffff,#ffffff") { document.getElementById('Color7').checked = true;}
</script>
	
	
	<input type="submit" value="Submit" style="color: #D8F2F0; background-color: #0F2D40; border: none; padding: 8px 30px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px;">
</form>


	</div></div>
	


<p>&nbsp;</p>
<p>&nbsp;</p>


            <div class="footer">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="https://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>

    </div>


   <script src="js/jquery-1.11.3.min.js"></script>
	<script src="js/bootstrap.js"></script>
<script>w3.includeHTML();</script>

    <script>
 $.ajax({
		type: "GET",
		url: "https://biomechanics.byu.edu/onlinebook/php/getcourse.php",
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

<?php

//Update Colours
switch ($_POST['colors'] ) {
    case "0":
        $colorscheme = "#0F2D40,#194759,#296B73,#3E8C84,#D8F2F0";
		$_SESSION['user']['Colors'] = $colorscheme;
		echo "<script>document.getElementById('Color1').checked = true;</script>";
        break;
    case "1":
        $colorscheme = "#131A40,#2142A6,#3359A6,#738CBF,#C2D7F2";
		$_SESSION['user']['Colors'] = $colorscheme;
		echo "<script>document.getElementById('Color2').checked = true;</script>";
        break;
    case "2":
        $colorscheme = "#071826,#164059,#567D8C,#F2E3D5,#F2F2F0";
		$_SESSION['user']['Colors'] = $colorscheme;
		echo "<script>document.getElementById('Color3').checked = true;</script>";
        break;
    case "3":
        $colorscheme = "#111111,#283032,#808285,#B6B8BB,#dddddd";
		$_SESSION['user']['Colors'] = $colorscheme;
		echo "<script>document.getElementById('Color4').checked = true;</script>";
		break;
	case "4":
        $colorscheme = "#0D0D0D,#161A26,#8C5656,#D9B7B0,#E9E9E9";
		$_SESSION['user']['Colors'] = $colorscheme;
		echo "<script>document.getElementById('Color5').checked = true;</script>";
		break;
	case "5":
        $colorscheme = "#010A26,#E83338,#011640,#B6D6F2,#FFFFFF";
		$_SESSION['user']['Colors'] = $colorscheme;
		echo "<script>document.getElementById('Color6').checked = true;</script>";
		break;
	case "6":
        $colorscheme = "#003366,#111111,#003366,#ffffff,#ffffff";
		$_SESSION['user']['Colors'] = $colorscheme;
		echo "<script>document.getElementById('Color7').checked = true;</script>";
		break;

}

if (is_numeric($_POST['colors'])) {

        $query = "UPDATE Users SET Colors = '" . $colorscheme . "' WHERE Username = '" . $_SESSION['user']['Username'] . "'"; 

        // This contains the definitions for any special tokens that we place in
        // our SQL query.  In this case, we are defining a value for the token
        // :username.  It is possible to insert $_POST['username'] directly into
        // your $query string; however doing so is very insecure and opens your
        // code up to SQL injection exploits.  Using tokens prevents this.
        // For more information on SQL injections, see Wikipedia:
        // http://en.wikipedia.org/wiki/SQL_Injection
        $query_params = array(
            ':colors' => $_POST['colors']
        );



        try
        {
            // These two statements run the query against your database table.
            $stmt = $db->prepare($query);
            $result = $stmt->execute($query_params);
        }
        catch(PDOException $ex)
        {
            // Note: On a production website, you should not output $ex->getMessage().
            // It may provide an attacker with helpful information about your code.
            die($query . "<br><br>" . $ex);
        }
}
//Update Content Choice
	switch ($_POST['contentchoice']) {
    case "0":
        $content = 0;
		$_SESSION['user']['contentchoice'] = $content;
		echo "<script>document.getElementById('default').checked = true;</script>";
        break;
    case "14":
        $content = 14;
		$_SESSION['user']['contentchoice'] = $content;
		echo "<script>document.getElementById('track').checked = true;</script>";
        break;
    case "10":
        $content = 10;
        $_SESSION['user']['contentchoice'] = $content;
		echo "<script>document.getElementById('soccer').checked = true;</script>";
		break;
    case "5":
        $content = 5;
		$_SESSION['user']['contentchoice'] = $content;
		echo "<script>document.getElementById('football').checked = true;</script>";
		break;
	
	default:

}

if (is_numeric($_POST['contentchoice'])) {
		
        $query = "UPDATE Users SET contentchoice = '" . $content . "' WHERE Username = '" . $_SESSION['user']['Username'] . "'"; 
        // This contains the definitions for any special tokens that we place in
        // our SQL query.  In this case, we are defining a value for the token
        // :username.  It is possible to insert $_POST['username'] directly into
        // your $query string; however doing so is very insecure and opens your
        // code up to SQL injection exploits.  Using tokens prevents this.
        // For more information on SQL injections, see Wikipedia:
        // http://en.wikipedia.org/wiki/SQL_Injection
        $query_params = array(
            ':contentchoice' => $_POST['contentchoice']
        );

        try
        {
            // These two statements run the query against your database table.
            $stmt = $db->prepare($query);
            $result = $stmt->execute($query_params);
        }
        catch(PDOException $ex)
        {
            // Note: On a production website, you should not output $ex->getMessage().
            // It may provide an attacker with helpful information about your code.
            die($query . "<br><br>" . $ex);
        }
	
}
	
?>
