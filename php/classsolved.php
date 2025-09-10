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
    $query = "SELECT User_ID, Fname, Lname, Register_Date FROM Users";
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



?>
<h1>Memberlist</h1>
<table border="1">
    <tr>
        <th>UserID</th>
        <th>Name</th>
		<th>Register Date</th>
		<th>Chapter 1 Problem 1</th>
		<th>Chapter 1 Problem 2</th>
		<th>Chapter 1 Problem 3</th>
		<th>Chapter 1 Problem 4</th>
		<th>Chapter 2 Problem 1</th>
		<th>Chapter 2 Problem 2</th>
		<th>Chapter 2 Problem 3</th>
		<th>Chapter 3 Problem 1</th>
		<th>Chapter 3 Problem 2</th>
		<th>Chapter 4 Problem 1</th>
		<th>Chapter 4 Problem 2</th>
		<th>Chapter 4 Problem 3</th>
		<th>Chapter 4 Problem 4</th>
		<th>Chapter 5 Problem 1</th>
		<th>Chapter 5 Problem 2</th>
		<th>Chapter 5 Problem 3</th>
		<th>Chapter 6 Problem 1</th>
		<th>Chapter 6 Problem 2</th>
		<th>Chapter 6 Problem 3</th>
		<th>Chapter 8 Problem 1</th>
		<th>Chapter 8 Problem 2</th>
		<th>Chapter 9 Problem 1</th>
		<th>Chapter 9 Problem 2</th>
		<th>Chapter 9 Problem 3</th>
		<th>Chapter 9 Problem 4</th>
		<th>Chapter 9 Problem 5</th>
		<th>Chapter 10 Problem 1</th>
		<th>Chapter 10 Problem 2</th>
		<th>Chapter 14 Problem 1</th>
		<th>Chapter 14 Problem 2</th>
		<th>Chapter 14 Problem 3</th>
		
    </tr>
    <?php foreach($userid as $key=>$User_ID): ?>
        <tr>
            <td><?php echo htmlentities($User_ID['User_ID'], ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?php echo htmlentities($User_ID['Lname'], ENT_QUOTES, 'UTF-8'); ?>, <?php echo htmlentities($User_ID['Fname'], ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?php echo htmlentities($User_ID['Register_Date'], ENT_QUOTES, 'UTF-8'); ?></td>
			<td><?php echo "<div id='1-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='1-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='1-3-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='1-4-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='2-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='2-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='2-3-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='3-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='3-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='4-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='4-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='4-3-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='4-4-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='5-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='5-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='5-3-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='6-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='6-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='6-3-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='8-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='8-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='9-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='9-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='9-3-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='9-4-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='9-5-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='10-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='10-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='14-1-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='14-2-" . $key . "'><div>"; ?></td>
			<td><?php echo "<div id='14-3-" . $key . "'><div>"; ?></td>
			
        </tr>
    <?php endforeach; ?>

	<!-- Chapter 1 Problem 1  -->
	<?php 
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('1-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	<!-- Chapter 1 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 1 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('1-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	<!-- Chapter 1 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 1 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('1-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	<!-- Chapter 1 Problem 4  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 1 AND Problem = 4";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('1-4-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
		
	<!-- Chapter 2 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 2 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('2-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
		
	<!-- Chapter 2 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 2 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('2-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
		
	<!-- Chapter 2 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 2 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('2-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>		
	<!-- Chapter 2 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 2 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('2-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
		
	<!-- Chapter 3 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 3 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('3-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
		
	<!-- Chapter 3 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 3 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('3-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
		
	<!-- Chapter 4 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 4 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('4-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>

	<!-- Chapter 4 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 4 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('4-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
<!-- Chapter 4 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 4 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('4-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
<!-- Chapter 4 Problem 4  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 4 AND Problem = 4";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('4-4-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
<!-- Chapter 5 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 5 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('5-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 5 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 5 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('5-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 5 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 5 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('5-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 6 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 6 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('6-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 6 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 6 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('6-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 6 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 6 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('6-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
<!-- Chapter 6 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 6 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('6-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 6 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 6 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('6-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 8 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 8 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('8-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
<!-- Chapter 8 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 8 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('8-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 9 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 9 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('9-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 9 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 9 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('9-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 9 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 9 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('9-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 9 Problem 4  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 9 AND Problem = 4";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('9-4-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 9 Problem 5  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 9 AND Problem = 5";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('9-5-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 10 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 4 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('4-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 10 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 10 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('10-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
	
<!-- Chapter 10 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 10 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('10-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
<!-- Chapter 14 Problem 1  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 14 AND Problem = 1";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('14-1-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
<!-- Chapter 14 Problem 2  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 14 AND Problem = 2";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('14-2-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>
	
	
<!-- Chapter 14 Problem 3  -->
	<?php 
	    $query = "SELECT Times_Solved FROM Users_Practice WHERE Chapter = 14 AND Problem = 3";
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
	
	<?php foreach($solved as $key=>$Solved): ?>
		<?php $item = htmlentities($Solved['Times_Solved'], ENT_QUOTES, 'UTF-8'); ?>
        <?php echo "<script>document.getElementById('14-3-" . $key . "').innerHTML = '" . $item . "'</script>"; ?>
    <?php endforeach; ?>

</table>
<a href="../login/private.php">Go Back</a><br />
