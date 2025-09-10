<?php
    require("common.php");
    include ("../ChromePhp.php");


$userid = $_POST['useridentification'];

ChromePhp::log($userid);

$prob0101 = 0;
$prob0102 = 0;
$prob0103 = 0;
$prob0103 = 0;
$prob0104 = 0;
$prob0201 = 0;
$prob0202 = 0;
$prob0203 = 0;
$prob0301 = 0;
$prob0302 = 0;
$prob0401 = 0;
$prob0402 = 0;
$prob0403 = 0;
$prob0404 = 0;
$prob0501 = 0;
$prob0502 = 0;
$prob0503 = 0;
$prob0601 = 0;
$prob0602 = 0;
$prob0603 = 0;
$prob0801 = 0;
$prob0802 = 0;
$prob0901 = 0;
$prob0902 = 0;
$prob0903 = 0;
$prob0904 = 0;
$prob0905 = 0;
$prob1001 = 0;
$prob1002 = 0;
$prob1401 = 0;
$prob1402 = 0;
$prob1403 = 0;

//Check if row exists
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}

$sql = "SELECT Chapter, Problem FROM Users_Practice WHERE User_ID = '" . $userid . "'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    // output data of each row
    while($row = $result->fetch_assoc()) {
        if ($row["Chapter"]==1 && $row["Problem"]==1) {
			$prob0101=1;
		}
		if ($row["Chapter"]==1 && $row["Problem"]==2) {
			$prob0102=1;
		}
		if ($row["Chapter"]==1 && $row["Problem"]==3) {
			$prob0103=1;
		}
		if ($row["Chapter"]==1 && $row["Problem"]==4) {
			$prob0104=1;
		}
		
		if ($row["Chapter"]==2 && $row["Problem"]==1) {
			$prob0201=1;
		}
		if ($row["Chapter"]==2 && $row["Problem"]==2) {
			$prob0202=1;
		}
		if ($row["Chapter"]==2 && $row["Problem"]==3) {
			$prob0203=1;
		}
		
		if ($row["Chapter"]==3 && $row["Problem"]==1) {
			$prob0301=1;
		}
		if ($row["Chapter"]==3 && $row["Problem"]==2) {
			$prob0302=1;
		}		
	
		if ($row["Chapter"]==4 && $row["Problem"]==1) {
			$prob0401=1;
		}
		if ($row["Chapter"]==4 && $row["Problem"]==2) {
			$prob0402=1;
		}
		if ($row["Chapter"]==4 && $row["Problem"]==3) {
			$prob0403=1;
		}
		if ($row["Chapter"]==4 && $row["Problem"]==4) {
			$prob0404=1;
		}
		
		if ($row["Chapter"]==5 && $row["Problem"]==1) {
			$prob0501=1;
		}
		if ($row["Chapter"]==5 && $row["Problem"]==2) {
			$prob0502=1;
		}
		if ($row["Chapter"]==5 && $row["Problem"]==3) {
			$prob0503=1;
		}

		if ($row["Chapter"]==6 && $row["Problem"]==1) {
			$prob0601=1;
		}
		if ($row["Chapter"]==6 && $row["Problem"]==2) {
			$prob0602=1;
		}
		if ($row["Chapter"]==6 && $row["Problem"]==3) {
			$prob0603=1;
		}
		if ($row["Chapter"]==6 && $row["Problem"]==4) {
			$prob0604=1;
		}
		
		if ($row["Chapter"]==8 && $row["Problem"]==1) {
			$prob0801=1;
		}
		if ($row["Chapter"]==8 && $row["Problem"]==2) {
			$prob0802=1;
		}
		
		if ($row["Chapter"]==9 && $row["Problem"]==1) {
			$prob0901=1;
		}
		if ($row["Chapter"]==9 && $row["Problem"]==2) {
			$prob0902=1;
		}
		if ($row["Chapter"]==9 && $row["Problem"]==3) {
			$prob0903=1;
		}
		if ($row["Chapter"]==9 && $row["Problem"]==4) {
			$prob0904=1;
		}
		if ($row["Chapter"]==9 && $row["Problem"]==5) {
			$prob0905=1;
		}
		
		if ($row["Chapter"]==10 && $row["Problem"]==1) {
			$prob1001=1;
		}
		if ($row["Chapter"]==10 && $row["Problem"]==2) {
			$prob1002=1;
		}
		
		if ($row["Chapter"]==14 && $row["Problem"]==1) {
			$prob1401=1;
		}
		if ($row["Chapter"]==14 && $row["Problem"]==2) {
			$prob1402=1;
		}
		if ($row["Chapter"]==14 && $row["Problem"]==3) {
			$prob1403=1;
		}
		
    }
} else {

}
$conn->close();

if($prob0101===1){echo "Chapter 1 Problem 1 exists<br>";}	else {echo "Chapter 1 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '1', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0102===1){echo "Chapter 1 Problem 2 exists<br>";}	else {echo "Chapter 1 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '1', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0103===1){echo "Chapter 1 Problem 3 exists<br>";}	else {echo "Chapter 1 Problem 3 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '1', '3')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0104===1){echo "Chapter 1 Problem 4 exists<br>";}	else {echo "Chapter 1 Problem 4 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '1', '4')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob0201===1){echo "Chapter 2 Problem 1 exists<br>";}	else {echo "Chapter 2 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '2', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0202===1){echo "Chapter 2 Problem 2 exists<br>";}	else {echo "Chapter 2 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '2', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0203===1){echo "Chapter 2 Problem 3 exists<br>";}	else {echo "Chapter 2 Problem 3 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '2', '3')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob0301===1){echo "Chapter 3 Problem 1 exists<br>";}	else {echo "Chapter 3 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '3', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0302===1){echo "Chapter 3 Problem 2 exists<br>";}	else {echo "Chapter 3 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '3', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob0401===1){echo "Chapter 4 Problem 1 exists<br>";}	else {echo "Chapter 4 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '4', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0402===1){echo "Chapter 4 Problem 2 exists<br>";}	else {echo "Chapter 4 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '4', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0403===1){echo "Chapter 4 Problem 3 exists<br>";}	else {echo "Chapter 4 Problem 3 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '4', '3')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0404===1){echo "Chapter 4 Problem 4 exists<br>";}	else {echo "Chapter 4 Problem 4 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '4', '4')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob0501===1){echo "Chapter 5 Problem 1 exists<br>";}	else {echo "Chapter 5 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '5', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0502===1){echo "Chapter 5 Problem 2 exists<br>";}	else {echo "Chapter 5 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '5', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0503===1){echo "Chapter 5 Problem 3 exists<br>";}	else {echo "Chapter 5 Problem 3 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '5', '3')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob0601===1){echo "Chapter 6 Problem 1 exists<br>";}	else {echo "Chapter 6 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '6', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0602===1){echo "Chapter 6 Problem 2 exists<br>";}	else {echo "Chapter 6 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '6', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0603===1){echo "Chapter 6 Problem 3 exists<br>";}	else {echo "Chapter 6 Problem 3 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '6', '3')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob0801===1){echo "Chapter 8 Problem 1 exists<br>";}	else {echo "Chapter 8 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '8', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0802===1){echo "Chapter 8 Problem 2 exists<br>";}	else {echo "Chapter 8 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '8', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob0901===1){echo "Chapter 9 Problem 1 exists<br>";}	else {echo "Chapter 9 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '9', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0902===1){echo "Chapter 9 Problem 2 exists<br>";}	else {echo "Chapter 9 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '9', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0903===1){echo "Chapter 9 Problem 3 exists<br>";}	else {echo "Chapter 9 Problem 3 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '9', '3')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0904===1){echo "Chapter 9 Problem 4 exists<br>";}	else {echo "Chapter 9 Problem 4 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '9', '4')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob0905===1){echo "Chapter 9 Problem 5 exists<br>";}	else {echo "Chapter 9 Problem 5 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '9', '5')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob1001===1){echo "Chapter 10 Problem 1 exists<br>";}	else {echo "Chapter 10 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '10', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob1002===1){echo "Chapter 10 Problem 2 exists<br>";}	else {echo "Chapter 10 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '10', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}

if($prob1401===1){echo "Chapter 14 Problem 1 exists<br>";}	else {echo "Chapter 14 Problem 1 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '14', '1')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob1402===1){echo "Chapter 14 Problem 2 exists<br>";}	else {echo "Chapter 14 Problem 2 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '14', '2')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
if($prob1403===1){echo "Chapter 14 Problem 3 exists<br>";}	else {echo "Chapter 14 Problem 3 does not exist<br>";		
try 
		{
		$conn = new mysqli($host, $username, $password, $dbname);
		if ($conn->connect_error) {die("Connection failed: " . $conn->connect_error);}
		$sql = "INSERT INTO Users_Practice (User_ID, Times_Solved, Chapter, Problem)
		VALUES ('" . $userid . "', '0', '14', '3')";
		if ($conn->query($sql) === TRUE) {} else {echo "Error: " . $sql . "<br>" . $conn->error;}
		$conn->close();
        }
        catch(PDOException $ex)
        {
            die("Failed to run query: " . $ex->getMessage());
        }
}
?>
<html>
<body>
	<form action="checkpracticefilled.php" method="post">
    User_ID:<br />
    <input id="text1" type="text" name="useridentification" value="" />
    <br />
    <input type="submit" value="Register" id="button" style="color: #D8F2F0; background-color: #0F2D40; border: none; padding: 8px 30px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px;" />
</form>
	</body></html>
