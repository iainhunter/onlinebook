<?php>
	require("../login/common.php");
	header("Content-type: text/css; charset: UTF-8");
	if(empty($_SESSION['user']))
    {
        header("Location: ../login/login.php");
        die("Redirecting to ../login/login.php");
    }
$query = "SELECT Colors FROM Users WHERE Username ='iainhunter'";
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
		if ($row["colors"] <> "") {
			$headerColor = $row["colors"];
		}
    endforeach;
	list($textColor, $headerColor, $Color1, $headerTextColor, $bodyColor) = explode(",", $row['colors']);
	$headerColor = $headerColor;
?>

body {
	color: <?php echo $textColor; ?>;
	background-color: <?php echo $bodyColor; ?>;
	text-align: left;
	font-family: 'Roboto', sans-serif;
}

* {
    box-sizing: border-box;
}


/* Style the header */
.header {
  grid-area: header;
  background-color: <?php echo $headerColor; ?>;
  color: <?php echo $bodyColor; ?>;
  padding: 2px;
  text-align: left;
  font-size: 28px;
}

/* The grid container */
.grid-container {
  display: grid;
  grid-template-areas:
  'header header header header header'
  'left left left left right'
  'footer footer footer footer footer';
}

.left,
.right {
  padding: 10px;
}

/* Style the left column */
.left {
  grid-area: left;
  background-color: <?php echo $bodyColor; ?>;
  color: <?php echo $textColor; ?>;
  font-size: 18px;
}

/* Style the right column */
.right {
  grid-area: right;
  background-color: #ffffff;
  font-size: 18px;
}

/* Style the footer */
.footer {
  grid-area: footer;
  background-color: <?php echo $bodyColor; ?>;
  padding: 10px;
  text-align: center;
}




/* NavBar */

.navbar {
	align: left;
}

ul.nav {
    list-style-type: none;
    margin: 0;
	padding-left: 0px;
	padding-right: 0px;
	padding-top: 0px;
	padding-bottom: 0px;
    overflow: hidden;
    background-color: <?php echo $headerColor; ?>;
    color: <?php echo $headerTextColor; ?>;
	font-size: 16px;
}

li.nav {
    float: left;
	font-size: 14px;
}

li.nav a, .dropbtn {
    display: inline-block;
    color: white;
    text-align: center;
    padding-left: 20px;
	padding-right: 0px;
	padding-top: 0px;
	padding-bottom: 0px;
    text-decoration: none;
}

li.nav a:hover, .dropdown:hover .dropbtn {
    background-color: <?php echo $headerColor; ?>;
}

li.dropdown {
    display: inline-block;
}

.dropdown-content {
    display: none;
    position: absolute;
    background-color: #f9f9f9;
    min-width: 160px;
    box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
    z-index: 1;
}

.dropdown-content a {
    color: black;
    padding: 8px 4px;
    text-decoration: none;
    display: block;
    text-align: left;
}

.dropdown-content a:hover {background-color: #f1f1f1}

.dropdown:hover .dropdown-content {
    display: block;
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
	color: #077B4C;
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
font-family: Arial;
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
padding: 10px;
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
	background-color: #c0c0c0;
}
/* Buttons */
.practiceProblem button {
	margin: 0px;
	margin-bottom: 0px;
	padding: 0px;
	border: 2px solid <?php echo $headerColor; ?>;
	font-family: Arial;
	-moz-border-radius: 10px;
	-webkit-border-radius: 10px;
	border-radius: 10px;
	height: 45px;
	width: 90px;
	text-align: center;
	vertical-align: middle;
}
/* Static Text*/
.practiceProblem .problemText{
	color: #ffffff;
	font-size: 16px;
	line-height: 130%;
	background: <?php echo $Color1; ?>;
}
/*Solve and New Button*/
.practiceProblem button {
cursor: pointer;
cursor: hand;
color: #dadada;
font-size: 16px;
font-weight:bold;
line-height:100%;
background:#404040;
background: -moz-linear-gradient(top, #dadada, #505050 28px, #303030 28px, #202020);
background: -webkit-gradient(linear, left top, left bottom, from(#bbbbbb), color-stop(0.5, #404040), color-stop(0.5, #303030), to(#202020));
}
.practiceProblem button:hover {
border-color: #707070;
}
.practiceProblem button:active {
	background: -moz-linear-gradient(top, #505050, #202020 28px, #303030 28px, #909090);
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
box-shadow: 0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23);
}
.practiceProblem .buttonClr:hover {
color: <?php echo $textColor; ?>;
background: <?php echo $bodyColor; ?>;
box-shadow: 0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23);
}
.practiceProblem .buttonClr:active {
color: <?php echo $bodyColor; ?>;
background: <?php echo $Color1; ?>;
box-shadow: 0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23);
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
	color: #D8F2F0;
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
margin-top:10px;
margin-bottom:10px;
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
.cqProblem .panel {
margin-top:5px;
background: <?php echo $headerColor; ?>;
color:#D8F2F0;
padding: 10px;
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
margin: 10px;
margin-bottom: 0px;
padding: 0px;
border: 2px solid #3E8C84;
font-family: Arial;
-moz-border-radius: 10px;
-webkit-border-radius: 10px;
border-radius: 10px;
height: 35px;
width: 75px;
text-align:center;
vertical-align: middle;
cursor: hand;
color: #dadada;
font-size: 16px;
font-weight: bold;
line-height: 100%;
background: #404040;
background: -moz-linear-gradient(top, #dadada, #505050 28px, #303030 28px, #202020);
background: -webkit-gradient(linear, left top, left bottom, from(#bbbbbb), color-stop(0.5, #404040), color-stop(0.5, #303030), to(#202020));
}

.cqbutton.active {
    background-color: #F8F8FF;
    color: #dadada;
}

.cqbutton {
    position: relative;
    float:right;
}

.cqbutton a {
    text-decoration: none;
    color: dadada;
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

h1,h2 {
    margin:0;
    padding:4px;
    font:bold 1.5em verdana;
    border-bottom:1px solid #000;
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




/*    New NavBar     */
/*Strip the ul of padding and list styling*/
ul {
    list-style-type:none;
    margin:0;
    padding:0;
    position: absolute;
}
/*Create a horizontal list with spacing*/
li {
    display:inline-block;
    float: left;
    margin-right: 1px;
}
/*Style for menu links*/
li a {
    display:block;
    min-width:140px;
    height: 50px;
    text-align: center;
    line-height: 50px;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    color: #fff;
    background: #2f3036;
    text-decoration: none;
}
/*Hover state for top level links*/
li:hover a {
    background: #19c589;
}
/*Style for dropdown links*/
li:hover ul a {
    background: #f3f3f3;
    color: #2f3036;
    height: 40px;
    line-height: 40px;
}
/*Hover state for dropdown links*/
li:hover ul a:hover {
    background: #19c589;
    color: #fff;
}
/*Hide dropdown links until they are needed*/
li ul {
    display: none;
}
/*Make dropdown links vertical*/
li ul li {
    display: block;
    float: none;
}
/*Prevent text wrapping*/
li ul li a {
    width: auto;
    min-width: 100px;
    padding: 0 20px;
}
/*Display the dropdown on hover*/
ul li a:hover + .hidden, .hidden:hover {
    display: block;
}
