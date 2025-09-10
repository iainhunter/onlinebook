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
            <div class="text-left col-sm-6">
            
				<p>&nbsp;</p>
            
<?php
//error_reporting(E_ALL);
//ini_set('display_errors', 'On');
//set_error_handler("var_dump");

require '/usr/share/php/libphp-phpmailer/src/Exception.php';
require '/usr/share/php/libphp-phpmailer/src/PHPMailer.php';
require '/usr/share/php/libphp-phpmailer/src/SMTP.php';

// Load Composer's autoloader
//require '../php/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;


                
// Connect to MySQL
require 'common.php';
				
include 'ChromePhp.php';
				
try {
$conn = new PDO("mysql:host={$host};dbname={$dbname};charset=utf8", $username, $password);
}
catch(PDOException $ex) 
    { 
        $msg = "Failed to connect to the database"; 
    } 

// Was the form submitted?
if (isset($_POST["ForgotPassword"])) {
	
	// Harvest submitted e-mail address
	if (filter_var($_POST["email"], FILTER_VALIDATE_EMAIL)) {
		$email = $_POST["email"];
	}else{
		echo "email is not valid";
		exit;
	}

	// Check to see if a user exists with this e-mail
	$query = $conn->prepare('SELECT Email FROM Users WHERE Email = :email');
	$query->bindParam(':email', $email);
	$query->execute();
	$userExists = $query->fetch(PDO::FETCH_ASSOC);

foreach($userExists as $currentEmail){
}
	$conn = null;

	if ($currentEmail)
	{
		// Create a unique salt. This will never leave PHP unencrypted.
		$salt = "498#2D83B631%3801EBD!801600D*7E3CC13";

		// Create the unique user password reset key
		$password = hash('sha512', $salt.$currentEmail);

		// Create a url which we will direct them to reset their password
		$pwrurl = "https://biomechanics.byu.edu/onlinebook/login/reset_password.php?q=".$password;
		
		// Mail them their key
		$mailbody = "Dear user,\n\nIf this e-mail does not apply to you please ignore it. It appears that you have requested a password reset at our website https://biomechanics.byu.edu/onlinebook\n\nTo reset your password, please click the link below. If you cannot click it, please paste it into your web browser's address bar.\n\n" . $pwrurl . "\n\nThanks,\nThe Administration";

		 
		//$headers = 'From: iainruns@gmail.com';
		
		//$status = mail($userExists["email"], "Password Reset", $mailbody, $headers);
		
		echo "A password reset email has been sent to: ", $currentEmail, "<br><a href='https://biomechanics.byu.edu/onlinebook/login/login.php'>Return to login page</a><br>";
		
	}
	else
    {echo "No user with that e-mail address exists.";
    }
    
    


// Instantiation and passing `true` enables exceptions
$mail = new PHPMailer(true);


try {
 
$yahoo_mail = new PHPMailer;
 
$yahoo_mail->IsSMTP();
// Send email using Yahoo SMTP server
$yahoo_mail->Host = 'smtp.mail.yahoo.com';
// port for Send email
$yahoo_mail->Port = 465;
$yahoo_mail->SMTPSecure = 'ssl';
$yahoo_mail->SMTPDebug = 1;
$yahoo_mail->SMTPAuth = true;
$yahoo_mail->Username = 'iain_hunter@yahoo.com';
$yahoo_mail->Password = 'rbcn kbng awwt fkcm';
 
$yahoo_mail->From = 'iain_hunter@yahoo.com';
$yahoo_mail->FromName = 'Biomechanics Book';// frome name
$yahoo_mail->AddAddress($currentEmail);  // Name is optional
 
$yahoo_mail->IsHTML(true); // Set email format to HTML
 
$yahoo_mail->Subject = 'Physics of Human Motion Password Reset';
$yahoo_mail->Body    = "Dear user,\n\nIf this e-mail does not apply to you please ignore it. It appears that you have requested a password reset at our website https://biomechanics.byu.edu/onlinebook\n\n <br><br>To reset your password, please click the link below. If you cannot click it, please paste it into your web browser's address bar.\n\n<br><br>" . $pwrurl . "\n\n<br><br>Thanks!";
$yahoo_mail->AltBody = "Dear user,\n\nIf this e-mail does not apply to you please ignore it. It appears that you have requested a password reset at our website https://biomechanics.byu.edu/onlinebook\n\nTo reset your password, please click the link below. If you cannot click it, please paste it into your web browser's address bar.\n\n" . $pwrurl . "\n\nThanks!";

if(!$yahoo_mail->Send()) {
echo 'Message could not be sent.';
echo 'Mailer Error: ' . $yahoo_mail->ErrorInfo;
exit;
}
else
{
echo 'Message of Send email using Yahoo SMTP server has been sent';
}
} catch (Exception $e) {
    echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
	print_r(error_get_last());
}	
}
?>


	  </div></div></div></body></html>