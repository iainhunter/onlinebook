<?php

    // First we execute our common code to connection to the database and start the session
    require("../login/common.php");

    // At the top of the page we check to see whether the user is logged in or not
    if(empty($_SESSION['user']))
    {
        // If they are not, we redirect them to the login page.
        header("Location: login.php");

        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to login.php");
    }

    // Everything below this point in the file is secured by the login system

    // We can retrieve a list of members from the database using a SELECT query.
    // In this case we do not have a WHERE clause because we want to select all
    // of the rows from the database table.
    //
    $query = "SELECT User_ID, Fname, Lname FROM Users";
    try
    {
        $result = $db->prepare($query);
        $result->execute();
        $userid = $result->fetchAll();

    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query.");
    }

    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 1 AND Problem = 1";
    try
    {
        // These two statements run the query against your database table.
        $result = $db->prepare($query);
        $result->execute();
        $solved = $result->fetchAll();
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query.");
    }

?>
<h1>Memberlist</h1>
<table border="1">
    <tr>
        <th>UserID</th>
        <th>Name</th>
		<th>Solved</th>
		<th>Solved</th>
    </tr>
    <?php foreach($userid as $key=>$User_ID): ?>
        <tr>
            <td><?php echo htmlentities($User_ID['User_ID'], ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?php echo htmlentities($User_ID['Lname'], ENT_QUOTES, 'UTF-8'); ?>, <?php echo htmlentities($User_ID['Fname'], ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?php echo "<div id='" . $key . "'><div>"; ?></td>
        </tr>
    <?php endforeach; ?>

	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
</table>
<a href="../login/private.php">Go Back</a><br />
