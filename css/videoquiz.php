<?php
	require("../login/common.php");
	include ("../ChromePhp.php");

	header("Content-type: text/css; charset: UTF-8");
	if(empty($_SESSION['user']))
    {
        header("Location: ../login/login.php");
        die("Redirecting to ../login/login.php");
    }

	////ChromePhp::log($_SESSION['user']['Username']);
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
}

* {
    box-sizing: border-box;
}

.info {
	font-size: 18px;
}
.quizButton {
	display: inline-block;
	background-color: <?php echo $otherColor; ?>;
	color: <?php echo $bodyColor; ?>;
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

.quizButton:hover {
    box-shadow:  3px 6px 6px 0 rgba(0,0,0,0.24), 6px 12px 12px 0 rgba(0,0,0,0.19);
}


@import "@material/form-field/mdc-form-field";
@import "@material/radio/mdc-radio";

.tablecolored {
  border-collapse: collapse;
  width: 600px;
}

#tablecolored td, #tablecolored th {
  border: 1px solid #ddd;
  padding: 8px;
}

.tablecolored tr:nth-child(even){background-color: #f2f2f2;}

.tablecolored tr:hover {background-color: #ddd;}

.tablecolored th {
  padding-top: 12px;
  padding-bottom: 12px;
  text-align: left;
  background-color: <?php echo $headerTextColor; ?>;
  color: white;
}

#menubar {
	position: absolute;
	left: 0px;
	top: 142px;
}

.HeaderTitle {
	color: <?php echo $headerTextColor; ?>;
	font-size: 48px;
	max-height: 69px;
	margin: 17px;
	white-space: nowrap;
	font-family: 'Roboto', sans-serif;
	font-weight: bold;
}

/* Style the header */
.header {
  max-width: 1290px;
  min-height: 181px;
  grid-area: header;
  background-color: <?php echo $headerColor; ?>;
  color: <?php echo $bodyColor; ?>;
  grid-gap: 0px;
  padding: 0px;
  text-align: left;
  font-size: 24px;
}

/* The grid container */
.grid-container {
  display: grid;
  padding: 0px;
  outline: 0px;
  border: none;
  max-width: 1200px;
  grid-template-areas:
  'header header header header header'
  'left right right right right'
  'footer footer footer footer footer';
}


.left,
.right,
.middle{
  padding: 10px;
	color: black;
	font-size: 14px;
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

/* For manage course page */
.leftManange,
.rightManange,
.middleManange{
  padding: 10px;
}

/* Style the left column */
.leftManange {
  max-width: 500px;
  grid-area: left;
  background-color: <?php echo $bodyColor; ?>;
  color: <?php echo $textColor; ?>;
  font-size: 18px;
}

/* Style the right column */
.rightManange {
  max-width: 500px;
  grid-area: right;
  background-color: #ffffff;
  font-size: 18px;
}

/* Style the footer */
.footerManange {
  grid-area: footer;
  background-color: <?php echo $bodyColor; ?>;
  padding: 0px;
  text-align: center;
}

/*  Glossary  */
.definition_box {
    display: none;
    position: absolute;
    padding: 5px 15px;
    width: 250px;
    background-color: GhostWhite;
    border: thin solid black;
    text-align: left;
    font-size: 14px;
}

.definition_box_close {
    position: relative;
    left: 10px;
    float: right;
    width: 17px;
    height: 17px;
    background-image: url('../close_button.gif');
    cursor: pointer;
}

#glossary dt {
    font-weight: bold;
    margin-top: .9em;
}

#glossary dt:first-child {
    margin-top: .3em;
}

#glossary dt:after {
    content: "  ";
}
.Definitions {
	float: none;
	font-style: normal;
	line-height: normal;
	font-weight: bold;
	font-variant: normal;
	text-transform: none;
    font-size: 1.1em;
	color: <?php echo $headerColor; ?>;
	text-decoration: none;
}




/*  Equation Rollover  */
.eqthumbnail{
position: relative;
z-index: 0;
}

.eqthumbnail:hover{
background-color: transparent;
z-index: 50;
}

.eqthumbnail span{ /*CSS for enlarged image*/
position: absolute;
background-color: <?php echo $headerColor; ?>;
padding: 3px;
left: -1000px;
border: 1px gray;
visibility: hidden;
color: black;
text-decoration: none;
}

.eqthumbnail span img{ /*CSS for enlarged image*/
border-width: 0;
padding: 3px;
}

.eqthumbnail:hover span{ /*CSS for enlarged image on hover*/
visibility: visible;
top: 0;
left: 60px; /*position where enlarged image should offset horizontally */

}



/*     Practice Problems     */
.practiceProblem body {
margin: 0;
padding: 0;
text-align: left;
vertical-align: middle;
background-color: #ffffff;
}

#ie {
background-color: #ffffff;
}
/* HELP BUTTON CONTROL TO OPEN INSTRUCTION */
.practiceProblem div.help {
float:center;
margin: 0px 0px 0px 0px;
padding-bottom:2px;
width:120px;
height:20px;
color: <?php echo $bodyColor; ?>;
font-size: 15px;
font-weight:bold;
text-indent:8px;
background-color: <?php echo $textColor; ?>;
cursor: pointer;
cursor: hand;
}
/* MAIN DIV CONTAINING ALL CONTENTS EXCEPT FOR NAV BUTTONS */
.practiceProblem div.main {
	padding: 10px;
	width: 220px;
	-moz-box-shadow: 5px 5px 10px rgba(0,0,0,0.3);
	-webkit-box-shadow: 5px 5px 10px rgba(0,0,0,0.3);
	box-shadow: 5px 5px 10px rgba(0,0,0,0.3);
	background-color: <?php echo $Color1; ?>;
}
.practiceProblem .panel {
margin-top:5px;
background:#3E8C84;
color:#ffffff;
padding: 4px;
display:block;
}
/* make rounded corners */
.practiceProblem .main, .practiceProblem .help, .practiceProblem .panel, .practiceProblem .inf {
-moz-border-radius: 0px;
-webkit-border-radius: 0px;
border-radius: 0px;
}
/*Random Numbers */
.practiceProblem input {
	margin: 0px;
	margin-bottom: 0px;
	padding: 0px;
	border: 1px solid <?php echo $headerColor; ?>;
	font-family: Arial;
	-moz-border-radius: 10px;
	-webkit-border-radius: 10px;
	border-radius: 10px;
	height: 20px;
	width: 50px;
	text-align: center;
	vertical-align: middle;
}

/* Answer Box */
.practiceProblem .answerBox {
	margin: 0px;
	margin-bottom: 0px;
	padding: 0px;
	border: 2px solid <?php echo $headerColor; ?>;
	font-family: Arial;
	-moz-border-radius: 10px;
	-webkit-border-radius: 10px;
	border-radius: 10px;
	height: 35px;
	width: 65px;
	text-align: center;
	vertical-align: middle;
	background-color: <?php echo $bodyColor; ?>;
}
/* Buttons */
.practiceProblem button {
    background-color: <?php echo $textColor; ?>;
    border: none;
    color: <?php echo $bodyColor; ?>;
    padding: 4px 6px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 14px;
    margin: 4px 2px;
    -webkit-transition-duration: 0.4s; /* Safari */
    transition-duration: 0.4s;
    cursor: pointer;
}
/* Static Text*/
.practiceProblem .problemText{
	color: #ffffff;
	font-size: 16px;
	line-height: 130%;
	background: <?php echo $Color1; ?>;
}

.practiceProblem button:hover {
background-color: <?php echo $bodyColor; ?>;
    color: <?php echo $textColor; ?>;
}

/*Clear button*/
.practiceProblem .buttonClr {
cursor: pointer;
cursor: hand;
color: <?php echo $bodyColor; ?>;
font-size: 14px;
font-weight:normal;
height: 25px;
width: 25px;
background: <?php echo $textColor; ?>;
-moz-border-radius: 0px;
-webkit-border-radius: 0px;
border-radius: 0px;
border: 0px solid black;
}
.practiceProblem .buttonClr:hover {
color: <?php echo $textColor; ?>;
background: <?php echo $bodyColor; ?>;
}
.practiceProblem .buttonClr:active {
color: <?php echo $bodyColor; ?>;
background: <?php echo $Color1; ?>;
}

/*Solved Box*/
.practiceProblem .solvedBox {
cursor: pointer;
cursor: hand;
color: #000000;
font-size: 14px;
font-weight: normal;
height: 26px;
width: 130px;
background:#dddddd;
-moz-border-radius: 0px;
-webkit-border-radius: 0px;
border-radius: 0px;
border: 0px solid black;
box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
  transition: all 0.3s cubic-bezier(.25,.8,.25,1);
}

/*Random Number*/
.practiceProblem input {
font-size: 16px;
font-weight:bold;
color: #000000;
height: 30;
width: 70;
xheight: 40;
}
/* Extra Help */
div.inf {
	float: left;
	margin: 0px 0px 0px 0px;
	padding-bottom: 0px;
	width: 110px;
	height: 20px;
	color: <?php echo $bodyColor; ?>;
	font-size: 15px;
	font-weight: bold;
	text-indent: 0px;
	text-align: center;
	background-color: <?php echo $textColor; ?>;
	cursor: pointer;
	cursor: hand;
}
/********* ARTICLE *********/
.practiceProblem .article p, .practiceProblem .article a, .practiceProblem .article li, .practiceProblem .article ol {
margin:0px;
margin-top:2px;
margin-bottom:2px;
text-align:left;
font-size: 12pt;
color: <?php echo $textColor; ?>;
background-color: <?php echo $bodyColor; ?>;
font-family: Times New Roman;
}
.practiceProblem ul {
margin:0px;
margin-top:2px;
margin-bottom:2px;
list-style-type:none;
padding-left:0px
}


/*******************************************************************************************************************/
/*  Concept Quiz Layout  */

.cqProblem body {
margin: 0;
padding: 0;
color: <?php echo $bodyColor; ?>;
font-family: Arial;
text-align: left;
vertical-align: middle;
background-color: <?php echo $textColor; ?>;
}

#ie {
background-color: #ffffff;
}

/* MAIN DIV CONTAINING ALL CONTENTS EXCEPT FOR NAV BUTTONS */
.cqProblem div.main {
	padding: 10px;
	width: 220px;
	color: <?php echo $bodyColor; ?>;
	-moz-box-shadow: 5px 5px 10px rgba(0,0,0,0.3);
	-webkit-box-shadow: 5px 5px 10px rgba(0,0,0,0.3);
	box-shadow: 5px 5px 10px rgba(0,0,0,0.3);
	background-color: <?php echo $headerColor; ?>;
}
.cqProblem .cqpanel {
width: 200px;
margin-top:2px;
background: <?php echo $headerColor; ?>;
color:#D8F2F0;
padding: 2px;
display:block;
}
/* make rounded corners */
.cqProblem .main, .cqProblem .help, .cqProblem .panel, .cqProblem .inf {
-moz-border-radius: 10px;
-webkit-border-radius: 10px;
border-radius: 10px;
}

/*************************************************/



/*    Quiz CSS      */
#cqtitle {
	font-size:small;
}

#quiz {
	text-indent: 0px;
	display: none;
}

.cqbutton {
    background-color: <?php echo $textColor; ?>;
    border: none;
    color: <?php echo $bodyColor; ?>;
    padding: 8px 12px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 14px;
    margin: 4px 2px;
    cursor: pointer;
	width: 80px;
}


.cqbutton.active {
    background-color: <?php echo $bodyColor; ?>;
    border: none;
    color: <?php echo $textColor; ?>;
}


#prev {
    display:none;
}

#start {
    display:none;
    width: 90px;
}



/*     Alert Box     */
#modalContainer {
    background-color:rgba(0, 0, 0, 0.3);
    position:absolute;
    width:100%;
    height:100%;
    top:0px;
    left:0px;
    z-index:10000;
    background-image:url(tp.png); /* required by MSIE to prevent actions on lower z-index elements */
}

#alertBox {
    position:relative;
    width:300px;
    min-height:100px;
    margin-top:50px;
    border:1px solid #666;
    background-color:#fff;
    background-repeat:no-repeat;
    background-position:20px 30px;
}

#modalContainer > #alertBox {
    position:fixed;
}

#alertBox h1 {
    margin:0;
    font:bold 0.9em verdana,arial;
    background-color:#3073BB;
    color:#FFF;
    border-bottom:1px solid #000;
    padding:2px 0 2px 5px;
}

#alertBox p {
    font:0.7em verdana,arial;
    height:50px;
    padding-left:5px;
    margin-left:55px;
}

#alertBox #closeBtn {
    display:block;
    position:relative;
    margin:5px auto;
    padding:7px;
    border:0 none;
    width:70px;
    font:0.7em verdana,arial;
    text-transform:uppercase;
    text-align:center;
    color:#FFF;
    background-color:#357EBD;
    border-radius: 3px;
    text-decoration:none;
}

/* unrelated styles */

#mContainer {
    position:relative;
    width:600px;
    margin:auto;
    padding:5px;
    border-top:2px solid #000;
    border-bottom:2px solid #000;
    font:0.7em verdana,arial;
}

h1 {
    margin:0;
    padding:4px;
    font:bold 1.5em verdana;
    border-bottom:1px solid #000;
}

h2 {
    margin:0;
    padding:4px;
    font:bold 1.3em verdana;
}

code {
    font-size:1.2em;
    color:#069;
}

#credits {
    position:relative;
    margin:25px auto 0px auto;
    width:350px;
    font:0.7em verdana;
    border-top:1px solid #000;
    border-bottom:1px solid #000;
    height:90px;
    padding-top:4px;
}

#credits img {
    float:left;
    margin:5px 10px 5px 0px;
    border:1px solid #000000;
    width:80px;
    height:79px;
}

.important {
    background-color:#F5FCC8;
    padding:2px;
}

code span {
    color:green;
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
	color: <?php echo $bodyColor; ?>;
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
    color: <?php echo $bodyColor; ?>;
    background: <?php echo $headerColor; ?>;
    text-decoration: none;
}
/*Hover state for top level links*/
li.nav:hover a {
    background: <?php echo $textColor; ?>;
}
/*Style for dropdown links*/
li.nav:hover ul.nav a {
    background: #f2f2f2;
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


/*  Radio Buttons   */
