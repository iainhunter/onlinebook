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
<html>

<div class="container-fluid" style="padding: 15px">

	<h1>Account Info</h1>
	<div id="acctinfo"></div>

<h1>Update Account</h1>
<form action="accountinfo.php" method="post">
    Username:<br />
    <input id="text1" type="text" name="username" value="<?php echo htmlentities($_SESSION['user']['Username'], ENT_QUOTES, 'UTF-8'); ?>"
    <br /><br />
    E-Mail:<br />
    <input id="text2" type="text" name="email" value="<?php echo htmlentities($_SESSION['user']['Email'], ENT_QUOTES, 'UTF-8'); ?>"
    <br /><br />
    Password:<br />
    <input id="text3" type="password" name="password" value="" />
    <br /><br />
    Confirm Password:<br />
    <input id="text4" type="password" name="confirmpassword" value="" />
    <br /><br />
    First Name:<br />
	<input type="text" name="fname" value="<?php echo htmlentities($_SESSION['user']['Fname'], ENT_QUOTES, 'UTF-8'); ?>"
    <br /><br />
    Last Name:<br />
    <input id="text6" type="text" name="lname" value="<?php echo htmlentities($_SESSION['user']['lname'], ENT_QUOTES, 'UTF-8'); ?>"
    <br /><br />
	Payment Code (To purchase a code, please go to: <a href="http://creativeworks.byu.edu/codes/Default.aspx" target="_blank">http://creativeworks.byu.edu/codes/Default.aspx</a>):<br />
	Codes last for 12 months.<br>
    <input type="text7" name="paymentcode" value="" />
    <br /><br />
	Please contact support at <a href="mailto:biomech@byu.edu">biomech@byu.edu</a> with any questions.<br></br>
    <input type="submit" value="Register" id="button" style="color: #D8F2F0; background-color: #0F2D40; border: none; padding: 8px 30px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px;" />
</form>
	</div>
	</html>
	</body>

<?php

    // First we execute our common code to connection to the database and start the session
    require("common.php");
    include ("ChromePhp.php");

    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {
        // If they are not, we redirect them to the login page.
        header("Location: login.php");

        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to login.php");
    }

	session_start();

	$tmpusername = $_SESSION['user']['Username'];


	//Check date of purchase
	$regdate = strtotime($_SESSION['user']['Register_Date']);
	$days = 366 - (time() - $regdate)/24/3600;
	$expiredate = date("d/M/Y", $regdate+365*24*3600);
	$dateformatted = date("d/M/Y", $regdate);
	if ($days<0) {
		$divString = "<script>document.getElementById('acctinfo').innerHTML = 'Welcome: " . $_SESSION['user']['Fname'] . "<br>Your access code was used to register on " . $dateformatted . "<br>Your access code expired on " . $expiredate . "<br>You can purchase another code and enter it on this page to renew your account for another year.'</script>";
	}
	else
	{
		$divString = "<script>document.getElementById('acctinfo').innerHTML = 'Welcome: " . $_SESSION['user']['lname'] . "<br>Your access code was used to register on: " . $dateformatted . "<br>Your access code will expire in " . $days . "on " . $expiredate . "'</script>";
	}
	echo($divString);
	echo(var_dump($_SESSION['user']));


    // This if statement checks to determine whether the registration form has been submitted
    // If it has, then the registration code is run, otherwise the form is displayed
    if(!empty($_POST))
    {
        // Ensure that the user has entered a non-empty username
        if(empty($_POST['username']))
        {
            // Note that die() is generally a terrible way of handling user errors
            // like this.  It is much better to display the error with the form
            // and allow the user to correct their mistake.  However, that is an
            // exercise for you to implement yourself.
            die("Please go back and enter a username.");
        }

        // Ensure that the user has entered a non-empty password
        if(empty($_POST['password']))
        {
            die("Please go back and enter a password.");
        }

		// Ensure password matches confirm password
		if ($_POST['password'] != $_POST['confirmpassword']) {
			die("Please go back, your password does not match your confirmation of password.");
		}

		// Ensure that the user has entered a non-empty password
        if(empty($_POST['fname']))
        {
            die("Please go back and enter your first name.");
        }

				// Ensure that the user has entered a non-empty password
        if(empty($_POST['lname']))
        {
            die("Please go back and enter your last name.");
        }

        // Make sure the user entered a valid E-Mail address
        // filter_var is a useful PHP function for validating form input, see:
        // http://us.php.net/manual/en/function.filter-var.php
        // http://us.php.net/manual/en/filter.filters.php
        if(!filter_var($_POST['email'], FILTER_VALIDATE_EMAIL))
        {
            die("Invalid E-Mail Address");
        }

        // We will use this SQL query to see whether the username entered by the
        // user is already in use.  A SELECT query is used to retrieve data from the database.
        // :username is a special token, we will substitute a real value in its place when
        // we execute the query.
        $query = "
            SELECT
                1
            FROM Users
            WHERE
                Username = :username
        ";

        // This contains the definitions for any special tokens that we place in
        // our SQL query.  In this case, we are defining a value for the token
        // :username.  It is possible to insert $_POST['username'] directly into
        // your $query string; however doing so is very insecure and opens your
        // code up to SQL injection exploits.  Using tokens prevents this.
        // For more information on SQL injections, see Wikipedia:
        // http://en.wikipedia.org/wiki/SQL_Injection
        $query_params = array(
            ':username' => $_POST['username']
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
            die("Failed to run query.");
        }

        // The fetch() method returns an array representing the "next" row from
        // the selected results, or false if there are no more rows to fetch.
        $row = $stmt->fetch();

        // If a row was returned, then we know a matching username was found in
        // the database already and we should not allow the user to continue.
        if($row)
        {
            die("This username is already in use");
        }

        // Now we perform the same type of check for the email address, in order
        // to ensure that it is unique.
        $query = "
            SELECT
                1
            FROM Users
            WHERE
                Email = :email
        ";

        $query_params = array(
            ':email' => $_POST['email']
        );

        try
        {
            $stmt = $db->prepare($query);
            $result = $stmt->execute($query_params);
        }
        catch(PDOException $ex)
        {
            die("Failed to run query.");
        }

        $row = $stmt->fetch();

        if($row)
        {
            die("This email address is already registered");
        }

        $query = "
            UPDATE Users SET (
                Username,
                Password,
                Salt,
                Email,
				        Fname,
				        Lname
            ) VALUES (
                :username,
                :password,
                :salt,
                :email,
				        :fname,
				        :lname
            )
        ";

        $salt = dechex(mt_rand(0, 2147483647)) . dechex(mt_rand(0, 2147483647));
        $password = hash('sha256', $_POST['password'] . $salt);

        // Next we hash the hash value 65536 more times.
        for($round = 0; $round < 65536; $round++)
        {
            	$password = hash('sha256', $password . $salt);
        }


		//No password or payment code
		//$query_params = array(':username' => $_POST['username'], ':email' => $_POST['email'], ':fname' => $_POST['fname'], ':lname' => $_POST['lname']);


		//No password
		//$query_params = array(':username' => $_POST['username'], ':email' => $_POST['email'], ':fname' => $_POST['fname'], ':lname' => $_POST['lname'], ':register_date' => date("Y-m-d"), ':paymentcode' => $_POST['paymentcode']);


		//No payment code
		//$query_params = array(':username' => $_POST['username'], ':password' => $password, ':salt' => $salt, ':email' => $_POST['email'], ':fname' => $_POST['fname'], ':lname' => $_POST['lname']);


        //Everything
		//$query_params = array(':username' => $_POST['username'], ':password' => $password, ':salt' => $salt, ':email' => $_POST['email'], ':fname' => $_POST['fname'], ':lname' => $_POST['lname'], ':register_date' => date("Y-m-d"), ':paymentcode' => $_POST['paymentcode']);

        try
        {
            // Execute the query to create the user
            $stmt = $db->prepare($query);
            $result = $stmt->execute($query_params);
        }
        catch(PDOException $ex)
        {
            // Note: On a production website, you should not output $ex->getMessage().
            // It may provide an attacker with helpful information about your code.
            die("Failed to run query.");
        }

        // This redirects the user back to the login page after they register
        header("Location: login.php");

        // Calling die or exit after performing a redirect using the header function
        // is critical.  The rest of your PHP script will continue to execute and
        // will be sent to the user if you do not die or exit.
        die("Redirecting to login.php");
    }

?>
