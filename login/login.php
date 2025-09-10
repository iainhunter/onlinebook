<?php
    $error_message = '';
    $submitted_username = '';               
    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");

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
                User_ID,
                Username,
                Password,
                Salt,
                Fname,
                Lname,
                Email,
                Register_Date,
        		Paid,
				Colors,
				contentchoice,
                Account_Type
            FROM
                Users
            WHERE
                Username = :username or Email = :username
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
		$regdate = strtotime($row['Register_Date']);
		$days = 366 - (time() - $regdate)/24/3600;

if ($row) {
    $stored_hash = $row['Password'];

    if (strpos($stored_hash, '$2y$') === 0 || strpos($stored_hash, '$argon2') === 0) {
        // ✅ Password is already using password_hash()
        if (password_verify($_POST['password'], $stored_hash)) {
            $login_ok = ($row['Paid'] == 1);

            // Optional: If you want to rehash with a newer cost
            if (password_needs_rehash($stored_hash, PASSWORD_DEFAULT)) {
                $new_hash = password_hash($_POST['password'], PASSWORD_DEFAULT);
                $stmt = $db->prepare("UPDATE Users SET Password = :password WHERE User_ID = :id");
                $stmt->execute([
                    ':password' => $new_hash,
                    ':id' => $row['User_ID']
                ]);
            }
        }
    } else {
        // 🔐 Manual legacy hash with SHA-256 and salt
        $check_password = hash('sha256', $_POST['password'] . $row['Salt']);
        for ($round = 0; $round < 65536; $round++) {
            $check_password = hash('sha256', $check_password . $row['Salt']);
        }

        if ($check_password === $stored_hash) {
            $login_ok = ($row['Paid'] == 1);

            // ✅ Migrate to password_hash()
            $new_hash = password_hash($_POST['password'], PASSWORD_DEFAULT);
            $stmt = $db->prepare("UPDATE Users SET Password = :password, Salt = NULL WHERE User_ID = :id");
            $stmt->execute([
                ':password' => $new_hash,
                ':id' => $row['User_ID']
            ]);
        }
    }

    if (!$login_ok && $row['Paid'] == 0) {
        echo '<script>alert("Code expired. Please purchase another year at: website.");</script>';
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
            unset($row['Salt']);
            unset($row['Password']);


            // This stores the user's data into the session at the index 'user'.
            // We will check this index on the private members-only page to determine whether
            // or not the user is logged in.  We can also use it to retrieve
            // the user's details.
            session_regenerate_id(true);
            $_SESSION['user'] = $row;

            
            // Redirect the user to the private members-only page.
            header("Location: ../index.php");
            die("Redirecting to: index.php");
        }
        else {
            if ($row && $row['Paid'] == 1) {
                // Set error message for display above the form
                $error_message = "Invalid login. Either your account doesn't exist or your subscription has expired.";

                // Preserve the entered username
                $submitted_username = htmlentities($_POST['username'], ENT_QUOTES, 'UTF-8');
            } else {
                // Optionally handle case where user is not found or hasn't paid
                $error_message = "Access denied or account not found.";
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

		<script>
		var getUrl = window.location;
		var baseUrl = getUrl .protocol + "//" + getUrl.host + "/" + getUrl.pathname.split('/')[1];
		console.log(baseUrl);
		if (baseUrl=="http://biomechanics.byu.edu/onlinebook" || baseUrl=="http://biomechanics.byu.edu/onlinebook/login/login.php") {window.location.href = "https://biomechanics.byu.edu/onlinebook/login/login.php";}
	</script>
	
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
             <?php if (!empty($error_message)): ?>
                <div class="alert alert-danger" role="alert">
                    <?= $error_message ?>
                </div>
            <?php endif; ?>

            <form action="login.php" class="form" method="post">
                <h1>Login</h1>
                Username or email:<br>
                <input name="username" style="color:#333333" type="text" value="<?= $submitted_username ?>"><br>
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
      <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/" >BYU Biomechanics</a></p>
    </div>
  </div>
  <hr>
</div>

<!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
<script src="../js/jquery-1.11.3.min.js"></script>
<script src="../js/bootstrap.js"></script>
<script>w3.includeHTML();</script>

</body>
</html>
