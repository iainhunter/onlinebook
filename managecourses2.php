<?php


    // First we execute our common code to connection to the database and start the session
    require("login/common.php");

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

if(!empty($_POST['coursename'])) {

    $coursename = str_replace("'", "\'" , $_POST['coursename']);
    
    $query = "SELECT * FROM Courses WHERE Instructor = :username AND CourseName = :coursename";
    $nocourse = false;
    
        $query_params = array(
            ':username' => $_SESSION['user']['Username'],
            ':coursename' => $_POST['coursename']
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
            $nocourse = true;
            echo "<script>alert('That cousename already exists. Please try a different one or delete the previous course.');</script>";
        }

    if ($nocourse == false) {
    $query = "
        INSERT INTO Courses (
            CourseName,
            CourseCodename,
            Instructor,
            CreationDate,
            ActiveCourse
        ) VALUES (
            :valCourseName,
            :valCourseCodename,
    		:valInstructor,
            :valCreationDate,
            :valActiveCourse
        )
    ";
    $query_params = array(
  		':valCourseName' => $_POST['coursename'],
        ':valCourseCodename' => uniqid(),
        ':valInstructor' => $_SESSION['user']['Username'],
  		':valCreationDate' => date("Y-m-d"),
        ':valActiveCourse' => 0
    );
    
    try
    {
        $stmt = $db->prepare($query);
        $result = $stmt->execute($query_params);
    }
    catch(PDOException $ex)
    {
        die($ex);
    }
}
}


// Create connection
$conn = mysqli_connect($host, $username, $password, $dbname);

if (!$conn) {
	die('Could not connect: ' . mysqli_error($conn));
}

?>

<!DOCTYPE html>
<html lang="en">

    <head>

    <title>Manage Courses</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">

	<script src="https://www.w3schools.com/lib/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>

        <style>
select {
    -webkit-appearance: button;
    -moz-appearance: button;
    -webkit-user-select: none;
    -moz-user-select: none;
    -webkit-padding-end: 20px;
    -moz-padding-end: 20px;
    -webkit-padding-start: 2px;
    -moz-padding-start: 2px;
    background-position: center right;
    background-repeat: no-repeat;
    border: 0px solid #AAA;
    border-radius: 2px;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.1);
    color: #5555FF;
    font-size: 18px;
    margin: 0;
    overflow: hidden;
    padding-top: 2px;
    padding-bottom: 2px;
    text-overflow: ellipsis;
    white-space: nowrap;
}

		@media (max-width: 1000px) {
			.grid-container  {
			grid-template-areas: 'header'
			'leftManange'
			'rightManange'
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
<body onload="getActive()">
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Manage Courses</p>
		<div id="menubar"></div>
    </div>

	<div class="leftManange">

  <div style="width: 100%; display: table;">
	        <form action="managecourses.php" class="form" method="post">
                <h1>Create New Course</h1>
                Course Name (ex. EXSC 362 Winter 2020):<br>
                <input name="coursename" style="color:#333333" type="text" size="40"><br>
                <br>
                <input id="button" type="submit" value="Submit"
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
      
    </div>
    </div>
    <div class="rightManange">
	  	<h1>Select Active Course</h1>
        <p>Select which course would like to be active</p>  
        <div id="courselist"></div>
        <hr>
          
<div id="attachedcourse"></div>
    <p>&nbsp;</p>
<p>&nbsp;</p>
    </div>
	

<p>&nbsp;</p>
<p>&nbsp;</p>

    <div class="footer">
		
		<div align="left" id="students"></div>
        <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a></p>
    </div>

</div>


   <script src="js/jquery-1.11.3.min.js"></script>
<script>w3.includeHTML();</script>

        <script>
            function detachCourse() {
                 $.ajax({
		type: "GET",
		url: "http://biomechanics.byu.edu/onlinebook/php/detachteacher.php",
		success: function(data){
			document.getElementById('txtCourse').innerHTML = data;
            document.getElementById('attachedcourse').innerHTML = data;
            $('#selectList').val(''); //add this line
            console.log(data);
			return;
		}
	});
            }
 
</script>
    
    <script>
 $.ajax({
		type: "GET",
		url: "http://biomechanics.byu.edu/onlinebook/php/getcourse.php",
		success: function(data){
			document.getElementById('txtCourse').innerHTML = data;
			return;
		}
	});
</script>
    
    <script>
        //Select course
        function selectCourse() {
            var opt;
            for ( var i = 0, len = document.getElementById('selectList').options.length; i < len; i++ ) {
                opt = document.getElementById('selectList').options[i];
                if ( opt.selected === true ) {
                    break;
                    }
                }
            var datatopass = opt.text;
            $.post('php/updatecourse.php', { dropdownValue: datatopass }, function(data){
            if (data) {
                document.getElementById('attachedcourse').innerHTML = "Current attached course is: " + data + "<br><button onclick='detachCourse()' style='color: #D8F2F0; background-color: #0F2D40; border: none; text-align: center; text-decoration: none; display: inline-block; width: 110px; height: 34px; font-size: 16px;'>Detach</button><br><br></p>";
                document.getElementById('txtCourse').innerHTML = data;
            }
            else
            {
                document.getElementById('attachedcourse').innerHTML = "No course currently attached."
            }
            });  
			$.post('php/quizscores.php', function(data){
            if (data) {
                document.getElementById('students').innerHTML = "Students in this course: " + data + "<p>&nbsp;</p><p>&nbsp;</p>";
            }
            else
            {
                document.getElementById('students').innerHTML = "No data";
            }
        }); 
        }

 
    </script>
 <script>
            var accounttype = "";
            $.ajax({
                type: "GET",
                url: "http://biomechanics.byu.edu/onlinebook/php/getaccounttype.php",
                success: function(data){
                    accounttype = data;
                    if (accounttype=="Teacher") {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarteacher.html?v=1.1'></div>";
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
            
     function getActive() {
         //Get Active Course
        $.post('php/getactivecourse.php', function(data){
            if (data) {
                document.getElementById('attachedcourse').innerHTML = "Current attached course is: " + data + " <button onclick='copyToClipboard(\"" + data + "\")'>Copy code</button><br><button onclick='detachCourse()' style='color: #D8F2F0; background-color: #0F2D40; border: none; text-align: center; text-decoration: none; display: inline-block; width: 110px; height: 34px; font-size: 16px;'>Detach</button><br><br></p>";
            }
            else
            {
                document.getElementById('attachedcourse').innerHTML = "No course currently attached."
            }
        });  
		$.post('php/quizscores.php', function(data){
            if (data) {
                document.getElementById('students').innerHTML = "<h2>Students in this course: </h2>" + data + "<p>&nbsp;</p><p>&nbsp;</p>";
            }
            else
            {
                document.getElementById('students').innerHTML = "No data";
            }
        });  
	 }

function copyToClipboard(text) {
    var dummy = document.createElement("textarea");
    text = text.substring(text.length-13, text.length);
    // to avoid breaking orgain page when copying more words
    // cant copy when adding below this code
    // dummy.style.display = 'none'
    document.body.appendChild(dummy);
    //Be careful if you use texarea. setAttribute('value', value), which works with "input" does not work with "textarea". – Eduard
    dummy.value = text;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
}
            </script>   
</body>


<?php
$sql = "SELECT CourseName, Instructor FROM Courses WHERE Instructor = '" . $_SESSION['user']['Username'] . "'";
$result = $conn->query($sql);

$data[] = "";
$i = 0;
$numrows = 0;
if ($result->num_rows > 0) {
    // output data of each row
    while($row = $result->fetch_assoc()) {
        $data[$i] = $row['CourseName'];
        $i=$i+1;
    }
} else {
    echo "0 results";
}
$numrows = $i-1;
echo "<script>document.getElementById('courselist').innerHTML = \"<select id='selectList' onchange='selectCourse()'>";
echo "<option disabled selected value> -- select a course -- </option>";
    for ($i = 0; $i <= $numrows; $i++) {
    echo "<option value='option" . $i . "'>" . $data[$i] . "</option>";
}
echo "</select>\"</script>";

//Find Active Course
$content="";
$query = "SELECT CourseName FROM `Courses` WHERE Instructor = '" . $_SESSION['user']['Username'] . "' AND ActiveCourse = 1";
    try
    {
        $stmt = $db->prepare($query);
        $stmt->execute();
        $rows = $stmt->fetchAll();
    }
    catch(PDOException $ex)
    {
        die("Failed to run query " . $query . ": " . $ex->getMessage());
    }
    foreach($rows as $row) {
        $content = $row['CourseName'];
	}
if ($content<>"") {
echo "<script>
    var sel = document.getElementById(\"selectList\");
    var val = \"" . $content . "\";
    for(var i = 0, j = sel.options.length; i < j; ++i) {
        if(sel.options[i].innerHTML === val) {
           sel.selectedIndex = i;
           break;
        }
    }
    document.getElementById('attachedcourse').innerHTML = \"<p><button onclick='detachCourse()' style='color: #D8F2F0; background-color: #0F2D40; border: none; text-align: center; text-decoration: none; display: inline-block; width: 120px; height: 40px; font-size: 16px;'>Detach</button><br><br></p>\";</script>";
}
else
{
    echo "<script>document.getElementById('txtCourse').innerHTML = 'No course currently attached.';
    document.getElementById('attachedcourse').innerHTML = 'No course currently attached.'\";</script>;";
}

$conn->close();
    ?>

</html>


