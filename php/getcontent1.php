<?php



    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");
    include ("../ChromePhp.php");
    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {
        // If they are not, we redirect them to the login page.
        header("Location: login/login.php");



        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to login.php");
    }

    // Everything below this point in the file is secured by the login system
    // We can retrieve a list of members from the database using a SELECT query.
    // In this case we do not have a WHERE clause because we want to select all
    // of the rows from the database table.
    $userid = $_SESSION['user']['User_ID'];
	$section = $_GET['q1'];
	$contentchoice = htmlentities($_SESSION['user']['contentchoice'], ENT_QUOTES, 'UTF-8');
	$chapters = array("chapter01intro", "chapter02intro", "chapter03intro", "chapter04intro", "chapter05intro", "chapter06intro", "chapter07intro", "chapter08intro", "chapter09intro", "chapter10intro", "chapter11intro", "chapter12intro", "chapter13intro", "chapter14intro", );
	//Get Content
    if (in_array($section, $chapters)) {
try
    {
		$query = "SELECT " . $section . " FROM `customcontent` WHERE interest = " . $contentchoice;
		$stmt = $db->prepare($query);
		$stmt->execute();
		$rows = $stmt->fetchAll();
    }
    catch(PDOException $ex)
    {
        die("Failed to run query " . $query . ": " . $ex->getMessage());
    }

    //Prepare data
    foreach($rows as $row) {
        $content = $row[$section];
	}


if ($content=="") {
	$interest=0;
	//Get Default
    $query = "SELECT " . $section . " FROM `customcontent` WHERE `interest` = " . $interest;
    try
    {
        $stmt = $db->prepare($query);
        $stmt->execute();
        $rows = $stmt->fetchAll();
    }
    catch(PDOException $ex)
    {
        die("Failed to run query: " . $ex->getMessage());
    }

    //Prepare data
    foreach($rows as $row) {
        $content = $row[$section];
	}
}

echo $content;

	}
?>
