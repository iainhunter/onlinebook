<?php

include ("../ChromePhp.php");

// Connect to MySQL
require("../login/common.php");

try {
$conn = new PDO("mysql:host={$host};dbname={$dbname};charset=utf8", $username, $password);
}
catch(PDOException $ex)
    {
        $msg = "Failed to connect to the database";
    }

	$passwordmatch = "False";

// Was the form submitted?
if (isset($_POST["ResetPasswordForm"]))
{
        // Ensure that the user has entered a non-empty username
        if(empty($_POST['email']))
        {
            // Note that die() is generally a terrible way of handling user errors
            // like this.  It is much better to display the error with the form
            // and allow the user to correct their mistake.  However, that is an
            // exercise for you to implement yourself.
            die("Please go back and enter your email address.");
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
		else
		{
			$passwordmatch = "True";
		}

        $email=$_POST['email'];
        // A salt is randomly generated here to protect again brute force attacks
        // and rainbow table attacks.  The following statement generates a hex
        // representation of an 8 byte salt.  Representing this in hex provides
        // no additional security, but makes it easier for humans to read.
        // For more information:
        // http://en.wikipedia.org/wiki/Salt_%28cryptography%29
        // http://en.wikipedia.org/wiki/Brute-force_attack
        // http://en.wikipedia.org/wiki/Rainbow_table
        $salt = dechex(mt_rand(0, 2147483647)) . dechex(mt_rand(0, 2147483647));

        // This hashes the password with the salt so that it can be stored securely
        // in your database.  The output of this next statement is a 64 byte hex
        // string representing the 32 byte sha256 hash of the password.  The original
        // password cannot be recovered from the hash.  For more information:
        // http://en.wikipedia.org/wiki/Cryptographic_hash_function
        $password = hash('sha256', $_POST['password'] . $salt);

        // Next we hash the hash value 65536 more times.  The purpose of this is to
        // protect against brute force attacks.  Now an attacker must compute the hash 65537
        // times for each guess they make against a password, whereas if the password
        // were hashed only once the attacker would have been able to make 65537 different
        // guesses in the same amount of time instead of only one.
        for($round = 0; $round < 65536; $round++)
        {
            	$password = hash('sha256', $password . $salt);
        }

	// Does the new reset key match the old one?
	$hash = $_POST[q];
	// Generate the reset key
	$tempsalt = "498#2D83B631%3801EBD!801600D*7E3CC13";
    $resetkey = hash('sha512', $tempsalt.$email);

	//ChromePhp::log("Reset Key: " . $resetkey);
	//ChromePhp::log("Hash: " . $hash);

	if ($resetkey == $hash)
	{
		//ChromePhp::log($passwordmatch);
		if ($passwordmatch == "True")
		{
			// Update the user's password
				$query = $conn->prepare("UPDATE Users SET Password = '" . $password ."', Salt = '" . $salt . "' WHERE Email = '". $email . "'");
			
				$query->bindParam(':password', $password);
				$query->bindParam(':email', $email);
				$query->bindParam(':salt', $salt);
				$query->execute();
				$conn = null;

				echo "Your password has been successfully reset.<br><a href='https://biomechanics.byu.edu/onlinebook/login/login.php'>Return to login page</a>";

		}
		else
			echo "Your password's do not match.";
	}
	else
		echo "Your password reset key is invalid.";
}

?>
