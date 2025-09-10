<?php
	require("../login/common.php");
	header("Content-type: text/css; charset: UTF-8");
	if(empty($_SESSION['user']))
    {
        header("Location: ../login/login.php");
        die("Redirecting to ../login/login.php");
    }
	$tmpuser = ($_SESSION['user']['Username']);
	$query = "SELECT Colors FROM Users WHERE Username = '" . $tmpuser . "'";
    try
    {
        // These two statements run the query against your database table.
        $stmt = $db->prepare($query);
        $stmt->execute();
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query: " . $ex->getMessage());
    }
    // Finally, we can retrieve all of the found rows into an array using fetchAll
    $rows = $stmt->fetchAll();
    foreach($rows as $row):
		if ($row["Colors"] <> "") {
			$headerColor = $row["Colors"];
		}
    endforeach;
	list($textColor, $headerColor, $Color1, $headerTextColor, $bodyColor) = explode(",", $row['Colors']);
	$headerColor = $headerColor;
?>

body {
	color: <?php echo $textColor; ?>;
	background-color: <?php echo $bodyColor; ?>;
	text-align: left;
	font-family: 'Helvetica', sans-serif;
 	margin: 0;
	max-width: 1400px;
}

* {
    box-sizing: border-box;
}

@import "@material/form-field/mdc-form-field";
@import "@material/radio/mdc-radio";

.welcome {
    color: darkgreen;
    font-family: 'Helvetica', sans-serif;
    font-size: 32px;
}

a {
	/* color: blue; */
}

.HeaderTitle {
	color: <?php echo $headerTextColor; ?>;
	font-size: 52px;
	margin: 17px;
}

h3 { margin: 5px;}

/* Style the header */
.header {
  max-width: 1290px;
  min-height: 200px;
  grid-area: header;
  top: 0px; 
  background-color: <?php echo $headerColor; ?>;
  color: <?php echo $bodyColor; ?>;
  grid-gap: 0px;
  padding: 0px;
  text-align: left;
  font-size: 28px;
}

/* The grid container */
.grid-container-2 {
  display: grid;
  padding: 0px;
  outline: 0px;
  border: none;
}



.left,
.right,
.middle {
  padding: 10px;
}

/* Style the middle column (for video quizzes) */
.middle {
  max-width: 600px;
  grid-area: middle;
  background-color: <?php echo $bodyColor; ?>;
  color: <?php echo $textColor; ?>;
  font-size: 18px;
}

/* Style the left column */
.left {
  max-width: 947px;
  grid-area: left;
  background-color: <?php echo $bodyColor; ?>;
  color: <?php echo $textColor; ?>;
  font-size: 18px;
}

/* Style the right column */
.right {
  max-width: 250px;
  grid-area: right;
  background-color: #ffffff;
  font-size: 18px;
}

/* Style the footer */
.footer {
  grid-area: footer;
  background-color: <?php echo $bodyColor; ?>;
  padding: 0px;
  text-align: center;
}


.grid-item {
  display: inline-block;
  width: 700px; /* Adjust the width as needed */
  box-sizing: border-box;
  padding: 10px;
}


/*    New NavBar     */
/*Strip the ul of padding and list styling*/
ul.nav {
    list-style-type:none;
    margin:0;
    padding:0;
    position: absolute;
	z-index: 51;
}
/*Create a horizontal list with spacing*/
li.nav {
    display:inline-block;
    float: left;
	vertical-align: middle;
}
/*Style for menu links*/
li.nav a {
    display:block;
    min-width:200px;
    height: 33px;
	line-height: 33px;
    text-align: center;
    font-size: 16px;
    color: #f5f5f5;
    background: <?php echo $headerColor; ?>;
    text-decoration: none;
}
/*Hover state for top level links*/
li.nav:hover a {
    background: <?php echo $headerColor; ?>;
}
/*Style for dropdown links*/
li.nav:hover ul.nav a {
    background: #f5f5f5;
    color: <?php echo $textColor; ?>;
    min-height: 33px;
    line-height: 33px;
}
/*Hover state for dropdown links*/
li.nav:hover ul.nav a:hover {
    background: <?php echo $Color1; ?>;
    color: #fff;
}
/*Hide dropdown links until they are needed*/
li.nav ul.nav {
    display: none;
}
/*Make dropdown links vertical*/
li.nav ul.nav li.nav {
    display: block;
	vertical-align: middle;
    float: none;
}
/*Display the dropdown on hover*/
ul li a:hover + .nav.hidden, .nav.hidden:hover {
    display: block;
}
/*Prevent text wrapping
li.nav ul.nav li.nav a {
    width: auto;
    min-width: 100px;
    padding: 0px;
}*/
/*Display the dropdown on hover*/
ul li a:hover + .nav, .nav:hover {
    display: block;
}


/* Make video responsive */
video {
  width: 100%    !important;
  height: auto   !important;
}

/* Make iframe responsive */
.iframe-container {
  overflow: hidden;
  padding-top: 56.25%;
  position: relative;
}

.iframe-container iframe {
   border: 0;
   height: 100%;
   left: 0;
   position: absolute;
   top: 0;
   width: 100%;
}

/* 4x3 Aspect Ratio */
.iframe-container-4x3 {
  padding-top: 75%;
}


textarea {
	width: 400px;
	height: 120px;
	border: 3px solid #cccccc;
	padding: 5px;
	font-family: 'Helvetica', sans-serif;
    font-size: 12pt;
}

button {
	display: inline-block;
	background-color: <?php echo $textColor; ?>;
	color: <?php echo $bodyColor; ?>;
	border: 0px;
	cursor: default;
	font-size: 14px;
	text-align: center;
	height: auto;
	line-height: 24px;
	min-width: 90px;
	max-width: 145px;
	margin-right: 4px;
	text-decoration: none;
	font-family: 'Helvetica', sans-serif;
	padding-right: 10px;
}

button:hover {
    box-shadow:  3px 6px 6px 0 rgba(0,0,0,0.24), 6px 12px 12px 0 rgba(0,0,0,0.19);
}

#submitbutton {
	display: inline-block;
	background-color: <?php echo $otherColor; ?>;
	color: #ffffff;
	border: 0px;
	cursor: default;
	font-size: 14px;
	text-align: center;
	height: auto;
	line-height: 24px;
	min-width: 120px;
	max-width: 145px;
	padding: 4px;
	text-decoration: none;
	font-family: 'Helvetica', sans-serif;
}

#submitbutton:hover {
    box-shadow:  3px 6px 6px 0 rgba(0,0,0,0.24), 6px 12px 12px 0 rgba(0,0,0,0.19);
}

table {
	border-collapse: collapse;
	border: 5;
}

td, th {
	color: #333333;
	padding: 8px;
	text-align: center;
}
th{
	color: #eeeeee;
	background: #1D1D1D;
}
tr:nth-child(even){background-color: #f2f2f2;}
tr:nth-child(odd){background-color: #E2E2E2;}
