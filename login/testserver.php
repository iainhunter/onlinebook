<?php
# Fill our vars and run on cli
# $ php -f db-connect-test.php
ini_set('display_errors', 'On');
error_reporting(E_ALL);

$dbname = 'biomechanics';
$dbuser = 'root';
$dbpass = '"a4!b3((@";';
$dbhost = 'olympic.byu.edu';


define('DBHOST', 'olympic.byu.edu');
define('DBUSER', 'root');
define('DBPASS', '');
define('DBNAME', 'biomechanics');

try {
    $bd= new PDO('mysql:host='.DBHOST.';dbname='.DBNAME,DBUSER,DBPASS);
}catch(Exception $e)
 {
    die('Erreur : '.$e->getMessage());
 }


?>