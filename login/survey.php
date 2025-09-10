<?php 

    // First we execute our common code to connection to the database and start the session 
    require("common.php"); 
     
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
     
    // We can display the user's username to them by reading it from the session array.  Remember that because 
    // a username is user submitted content we must use htmlentities on it before displaying it to the user. 
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Training</title>

    <link href="css/glossary.css" rel="stylesheet" type="text/css" />
    <link href="css/dictionary.css" rel="stylesheet" type="text/css" />
    <link href="css/practiceProblems.css" rel="stylesheet" type="text/css" />
    <link href="css/style.css" rel="stylesheet" type="text/css" />
    <link href="css/booklayout.css" rel="stylesheet" type="text/css" />
    <link href="css/equationrollover.css" rel="StyleSheet" type="text/css" media="screen" />
    <link href="css/quizzes.css" type="text/css" rel="stylesheet" />
    <link href="css/alert.css" type="text/css" rel="stylesheet" />
    <link href="http://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    <link href="css/bootstrap.css" rel="stylesheet">
    <script type="text/javascript" src="dictionary/jquery-1.5.1.min.js" language="javascript"></script>
    <script type="text/javascript" src="dictionary/dictionary.js" language="javascript"></script>
	<script src="https://www.w3schools.com/lib/w3.js"></script>
</head>

<body>
    <div class="container-fluid">
        <div class="row" style="background-color: #194759;">
            <div class="text-left col-sm-12">
                <img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><img src="images/header.png" width="732" height="auto" style="max-width: 100%" alt="" />
                <p>
                    <font size="+3" color="#DFF2F2">Survey of Interests</font>
                </p>
            </div>
        </div>
    </div>

<div w3-include-html="navbar.html"></div>
   
    <div class="container-fluid">

        <div class="row">
            <div class="text-left col-sm-9">
<h3>Interests Survey</h3>

Please rank the top three activities in terms of your interest in them? - This is to help guide future examples withing the text.<br>
<div id="accordion">
    <div class="group" id="divGroup1">
        <div class="content">Section 1</div>
    </div>
    <div class="group" id="divGroup2">
        <div class="content">Section 2</div>
    </div>
    <div class="group"  id="divGroup3">
        <div class="content">Section 3</div>
    </div>
    <div class="group"  id="divGroup4">
        <div class="content">Section 4</div>
    </div>
</div>
 
 <input id="changevalues" type="text" value="" />


            <div class="row">
                <div class="text-center col-md-6 col-md-offset-3">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
            </div>
            <hr>
        </div>
    </div>

<!--   Sorting script   -->
<script type="text/javascript">
	$(function () {
		$("#accordion")
            .accordion({
            	header: "> div > div.content"
            })
            .sortable({
            	axis: "y",
            	handle: "div.content",
            	update: function (event, ui) {
            		getValues();
            	}
            });
	});

	function getValues() {
		var values = [];
		$('#accordion > .group').each(function (index) {
			values.push($(this).attr("id").replace("divGroup", ""));
		});
		$('#changevalues').val(values);
	}
</script>
 <style type="text/css">
    .group{
        background:gray;
        color:#ffffff;
        margin:3px 0;
        cursor:pointer;
        width:200px;
        padding:10px;
		border-radius:5px;
    }
	
	.group:hover{
		background:#9C3;
	}
 </style>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/jquery-1.11.3.min.js"></script>
    <script src="js/bootstrap.js"></script><script type="text/javascript" src="http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js" type="text/javascript"></script>
	<script type="text/javascript" src="http://code.jquery.com/ui/1.9.2/jquery-ui.js"></script>
    <script>w3.includeHTML();</script>
</body>

</html>