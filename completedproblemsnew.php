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
        die("Redirecting to login.php"); 
    } 
?>

<!DOCTYPE html>
<html lang="en">

    <head>

    <title>Completed Problems</title>
	
	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/stylecompletedproblems.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script src="https://www.w3schools.com/lib/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	
	<style>
		@media (max-width: 1000px) {
			.grid-container  {
				grid-template-areas:
				'header' 
				'column1'  
				'column2' 
				'column3'
				'footer';
			}
			h4 {  margin-top: 100px; }
		}
		@media (max-width: 427px) {
			h4 {  margin-top: 150px; }
		}
			
	</style>
	
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'UA-109277761-1');
</script>
</head>
<body>
<div class="grid-container">
	<div class="item1">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement</div>
		<p>Completed Problems</p>
		<div w3-include-html="navbarcss.html"></div>
    </div>
	
  <div class="item2">
    <h4> </h4>
	  <h3>Chapter 1: Forces</h3>
	  <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved011" type="text" /> <button class="buttonClr" id="btn_Reset011">X</button></div>
      <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved012" type="text" /> <button class="buttonClr" id="btn_Reset012">X</button></div>
      <div>Problem 3:&nbsp;<input class="solvedBox" id="txt_Solved013" type="text" /> <button class="buttonClr" id="btn_Reset013">X</button></div>
      <div>Problem 4:&nbsp;<input class="solvedBox" id="txt_Solved014" type="text" /> <button class="buttonClr" id="btn_Reset014">X</button></div>
	  
	 <h3>Chapter 2: Linear Kinematics</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved021" type="text" /> <button class="buttonClr" id="btn_Reset021">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved022" type="text" /> <button class="buttonClr" id="btn_Reset022">X</button></div>
       <div>Problem 3:&nbsp;<input class="solvedBox" id="txt_Solved023" type="text" /> <button class="buttonClr" id="btn_Reset023">X</button></div>
                    
	<h3>Chapter 3: Projectile Motion</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved031" type="text" /> <button class="buttonClr" id="btn_Reset031">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved032" type="text" /> <button class="buttonClr" id="btn_Reset032">X</button></div>

	<h3>Chapter 4: Linear Kinetics</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved041" type="text" /> <button class="buttonClr" id="btn_Reset041">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved042" type="text" /> <button class="buttonClr" id="btn_Reset042">X</button></div>
       <div>Problem 3:&nbsp;<input class="solvedBox" id="txt_Solved043" type="text" /> <button class="buttonClr" id="btn_Reset043">X</button></div>
       <div>Problem 4:&nbsp;<input class="solvedBox" id="txt_Solved044" type="text" /> <button class="buttonClr" id="btn_Reset044">X</button></div>
  </div>
	
  <div class="item3">
	<h3>Chapter 5: Work, Power, &amp; Energy</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved051" type="text" /> <button class="buttonClr" id="btn_Reset051">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved052" type="text" /> <button class="buttonClr" id="btn_Reset052">X</button></div>
       <div>Problem 3:&nbsp;<input class="solvedBox" id="txt_Solved053" type="text" /> <button class="buttonClr" id="btn_Reset053">X</button></div>
                    
	<h3>Chapter 6: Torques &amp; Center of Mass</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved061" type="text" /> <button class="buttonClr" id="btn_Reset061">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved062" type="text" /> <button class="buttonClr" id="btn_Reset062">X</button></div>
       <div>Problem 3:&nbsp;<input class="solvedBox" id="txt_Solved063" type="text" /> <button class="buttonClr" id="btn_Reset063">X</button></div>

	<h3>Chapter 8: Angular Kinematics</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved081" type="text" /> <button class="buttonClr" id="btn_Reset081">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved082" type="text" /> <button class="buttonClr" id="btn_Reset082">X</button></div>
  </div>
	
  <div class="item4">
	<h3>Chapter 9: Angular Kinetics</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved091" type="text" /> <button class="buttonClr" id="btn_Reset091">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved092" type="text" /> <button class="buttonClr" id="btn_Reset092">X</button></div>
       <div>Problem 3:&nbsp;<input class="solvedBox" id="txt_Solved093" type="text" /> <button class="buttonClr" id="btn_Reset093">X</button></div>
       <div>Problem 4:&nbsp;<input class="solvedBox" id="txt_Solved094" type="text" /> <button class="buttonClr" id="btn_Reset094">X</button></div>
       <div>Problem 5:&nbsp;<input class="solvedBox" id="txt_Solved095" type="text" /> <button class="buttonClr" id="btn_Reset095">X</button></div>

	<h3>Chapter 10: Fluid Mechanics</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved101" type="text" /> <button class="buttonClr" id="btn_Reset101">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved102" type="text" /> <button class="buttonClr" id="btn_Reset102">X</button></div>

	<h3>Chapter 14: Injury Mechanics</h3>
       <div>Problem 1:&nbsp;<input class="solvedBox" id="txt_Solved141" type="text" /> <button class="buttonClr" id="btn_Reset141">X</button></div>
       <div>Problem 2:&nbsp;<input class="solvedBox" id="txt_Solved142" type="text" /> <button class="buttonClr" id="btn_Reset142">X</button></div>
       <div>Problem 3:&nbsp;<input class="solvedBox" id="txt_Solved143" type="text" /> <button class="buttonClr" id="btn_Reset143">X</button></div>
  </div>

<p>&nbsp;</p>
<p>&nbsp;</p>

            <div class="item5">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
            
    </div>
       
        <script type="text/javascript" src="js/jquery-1.5.1.min.js">
    </script>
<script type="text/javascript">

//Get solvedArray from database
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			//console.log($solvedArray[11]);
       }
    };
    xhttp.open("GET", "php/completedarray.php", false);
    xhttp.send(); 
	
	
	
// main functions
$(document).ready(function () {

    //CHAPTER 1 PROBLEM 1
        if (parseInt($solvedArray[10])>0)
            {
               var solvedBox011 = $(document.getElementById('txt_Solved011'));
               solvedBox011.val("Solved: " + $solvedArray[10] + " time(s)");
               solvedBox011.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox011.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox011.css('color', 'white');
            }
      else
           {
               var solvedBox011 = $(document.getElementById('txt_Solved011'));
               solvedBox011.val("Not Solved Yet");
           }
//CHAPTER 1 PROBLEM 2
        if (parseInt($solvedArray[11])>0)
            {
               var solvedBox012 = $(document.getElementById('txt_Solved012'));
               solvedBox012.val("Solved: " + $solvedArray[11] + " time(s)");
               solvedBox012.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox012.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox012.css('color', 'white');
            }
      else
           {
               var solvedBox012 = $(document.getElementById('txt_Solved012'));
               solvedBox012.val("Not Solved Yet");
           }
		   
    //CHAPTER 1 PROBLEM 3
        if (parseInt($solvedArray[12])>0)
            {
               var solvedBox013 = $(document.getElementById('txt_Solved013'));
               solvedBox013.val("Solved: " + $solvedArray[12] + " time(s)");
               solvedBox013.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox013.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox013.css('color', 'white');
            }
      else
           {
               var solvedBox013 = $(document.getElementById('txt_Solved013'));
               solvedBox013.val("Not Solved Yet");
           }

    //CHAPTER 1 PROBLEM 4
        if (parseInt($solvedArray[13])>0)
            {
               var solvedBox014 = $(document.getElementById('txt_Solved014'));
               solvedBox014.val("Solved: " + $solvedArray[13] + " time(s)");
               solvedBox014.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox014.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox014.css('color', 'white');
            }
      else
           {
               var solvedBox014 = $(document.getElementById('txt_Solved014'));
               solvedBox014.val("Not Solved Yet");
           }

    //CHAPTER 2 PROBLEM 1
        if (parseInt($solvedArray[20])>0)
            {
               var solvedBox021 = $(document.getElementById('txt_Solved021'));
               solvedBox021.val("Solved: " + $solvedArray[20] + " time(s)");
               solvedBox021.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox021.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox021.css('color', 'white');
            }
      else
           {
               var solvedBox021 = $(document.getElementById('txt_Solved021'));
               solvedBox021.val("Not Solved Yet");
           }

    //CHAPTER 2 PROBLEM 2
        if (parseInt($solvedArray[21])>0)
            {
               var solvedBox022 = $(document.getElementById('txt_Solved022'));
               solvedBox022.val("Solved: " + $solvedArray[21] + " time(s)");
               solvedBox022.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox022.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox022.css('color', 'white');
            }
      else
           {
               var solvedBox022 = $(document.getElementById('txt_Solved022'));
               solvedBox022.val("Not Solved Yet");
           }

    //CHAPTER 2 PROBLEM 3
        if (parseInt($solvedArray[22])>0)
            {
               var solvedBox023 = $(document.getElementById('txt_Solved023'));
               solvedBox023.val("Solved: " + $solvedArray[22] + " time(s)");
               solvedBox023.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox023.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox023.css('color', 'white');
            }
      else
           {
               var solvedBox023 = $(document.getElementById('txt_Solved023'));
               solvedBox023.val("Not Solved Yet");
           }


    //CHAPTER 3 PROBLEM 1
        if (parseInt($solvedArray[30])>0)
            {
               var solvedBox031 = $(document.getElementById('txt_Solved031'));
               solvedBox031.val("Solved: " + $solvedArray[30] + " time(s)");
               solvedBox031.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox031.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox031.css('color', 'white');
            }
      else
           {
               var solvedBox031 = $(document.getElementById('txt_Solved031'));
               solvedBox031.val("Not Solved Yet");
           }

    //CHAPTER 3 PROBLEM 2
        if (parseInt($solvedArray[31])>0)
            {
               var solvedBox032 = $(document.getElementById('txt_Solved032'));
               solvedBox032.val("Solved: " + $solvedArray[31] + " time(s)");
               solvedBox032.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox032.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox032.css('color', 'white');
            }
      else
           {
               var solvedBox032 = $(document.getElementById('txt_Solved032'));
               solvedBox032.val("Not Solved Yet");
           }

    //CHAPTER 4 PROBLEM 1
        if (parseInt($solvedArray[40])>0)
            {
               var solvedBox041 = $(document.getElementById('txt_Solved041'));
               solvedBox041.val("Solved: " + $solvedArray[40] + " time(s)");
               solvedBox041.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox041.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox041.css('color', 'white');
            }
      else
           {
               var solvedBox041 = $(document.getElementById('txt_Solved041'));
               solvedBox041.val("Not Solved Yet");
           }

    //CHAPTER 4 PROBLEM 2
        if (parseInt($solvedArray[41])>0)
            {
               var solvedBox042 = $(document.getElementById('txt_Solved042'));
               solvedBox042.val("Solved: " + $solvedArray[41] + " time(s)");
               solvedBox042.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox042.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox042.css('color', 'white');
            }
      else
           {
               var solvedBox042 = $(document.getElementById('txt_Solved042'));
               solvedBox042.val("Not Solved Yet");
           }

    //CHAPTER 4 PROBLEM 3
        if (parseInt($solvedArray[42])>0)
            {
               var solvedBox043 = $(document.getElementById('txt_Solved043'));
               solvedBox043.val("Solved: " + $solvedArray[42] + " time(s)");
               solvedBox043.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox043.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox043.css('color', 'white');
            }
      else
           {
               var solvedBox043 = $(document.getElementById('txt_Solved043'));
               solvedBox043.val("Not Solved Yet");
           }

    //CHAPTER 4 PROBLEM 4
        if (parseInt($solvedArray[43])>0)
            {
               var solvedBox044 = $(document.getElementById('txt_Solved044'));
               solvedBox044.val("Solved: " + $solvedArray[43] + " time(s)");
               solvedBox044.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox044.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox044.css('color', 'white');
            }
      else
           {
               var solvedBox044 = $(document.getElementById('txt_Solved044'));
               solvedBox044.val("Not Solved Yet");
           }

    //CHAPTER 5 PROBLEM 1
        if (parseInt($solvedArray[50])>0)
            {
               var solvedBox051 = $(document.getElementById('txt_Solved051'));
               solvedBox051.val("Solved: " + $solvedArray[50] + " time(s)");
               solvedBox051.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox051.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox051.css('color', 'white');
            }
      else
           {
               var solvedBox051 = $(document.getElementById('txt_Solved051'));
               solvedBox051.val("Not Solved Yet");
           }

    //CHAPTER 5 PROBLEM 2
        if (parseInt($solvedArray[51])>0)
            {
               var solvedBox052 = $(document.getElementById('txt_Solved052'));
               solvedBox052.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox052.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox052.css('color', 'white');
               solvedBox052.val("Solved: " + $solvedArray[51] + " time(s)");
            }
      else
           {
               var solvedBox052 = $(document.getElementById('txt_Solved052'));
               solvedBox052.val("Not Solved Yet");
           }

    //CHAPTER 5 PROBLEM 3
        if (parseInt($solvedArray[52])>0)
            {
               var solvedBox053 = $(document.getElementById('txt_Solved053'));
               solvedBox053.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox053.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox053.css('color', 'white');
               solvedBox053.val("Solved: " + $solvedArray[52] + " time(s)");
            }
      else
           {
               var solvedBox053 = $(document.getElementById('txt_Solved053'));
               solvedBox053.val("Not Solved Yet");
           }

    //CHAPTER 6 PROBLEM 1
        if (parseInt($solvedArray[60])>0)
            {
               var solvedBox061 = $(document.getElementById('txt_Solved061'));
               solvedBox061.val("Solved: " + $solvedArray[60] + " time(s)");
               solvedBox061.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox061.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox061.css('color', 'white');
            }
      else
           {
               var solvedBox061 = $(document.getElementById('txt_Solved061'));
               solvedBox061.val("Not Solved Yet");
           }

    //CHAPTER 6 PROBLEM 2
        if (parseInt($solvedArray[61])>0)
            {
               var solvedBox062 = $(document.getElementById('txt_Solved062'));
               solvedBox062.val("Solved: " + $solvedArray[61] + " time(s)");
               solvedBox062.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox062.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox062.css('color', 'white');
            }
      else
           {
               var solvedBox062 = $(document.getElementById('txt_Solved062'));
               solvedBox062.val("Not Solved Yet");
           }

    //CHAPTER 6 PROBLEM 3
        if (parseInt($solvedArray[62])>0)
            {
               var solvedBox063 = $(document.getElementById('txt_Solved063'));
               solvedBox063.val("Solved: " + $solvedArray[62] + " time(s)");
               solvedBox063.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox063.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox063.css('color', 'white');
            }
      else
           {
               var solvedBox063 = $(document.getElementById('txt_Solved063'));
               solvedBox063.val("Not Solved Yet");
           }

    //CHAPTER 8 PROBLEM 1
        if (parseInt($solvedArray[80])>0)
            {
               var solvedBox081 = $(document.getElementById('txt_Solved081'));
               solvedBox081.val("Solved: " + $solvedArray[80] + " time(s)");
               solvedBox081.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox081.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox081.css('color', 'white');
            }
      else
           {
               var solvedBox081 = $(document.getElementById('txt_Solved081'));
               solvedBox081.val("Not Solved Yet");
           }

    //CHAPTER 8 PROBLEM 2
        if (parseInt($solvedArray[81])>0)
            {
               var solvedBox082 = $(document.getElementById('txt_Solved082'));
               solvedBox082.val("Solved: " + $solvedArray[81] + " time(s)");
               solvedBox082.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox082.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox082.css('color', 'white');
            }
      else
           {
               var solvedBox082 = $(document.getElementById('txt_Solved082'));
               solvedBox082.val("Not Solved Yet");
           }

    //CHAPTER 9 PROBLEM 1
        if (parseInt($solvedArray[90])>0)
            {
               var solvedBox091 = $(document.getElementById('txt_Solved091'));
               solvedBox091.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox091.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox091.css('color', 'white');
               solvedBox091.val("Solved: " + $solvedArray[90] + " time(s)");
            }
      else
           {
               var solvedBox091 = $(document.getElementById('txt_Solved091'));
               solvedBox091.val("Not Solved Yet");
           }

    //CHAPTER 9 PROBLEM 2
        if (parseInt($solvedArray[91])>0)
            {
               var solvedBox092 = $(document.getElementById('txt_Solved092'));
               solvedBox092.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox092.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox092.css('color', 'white');
               solvedBox092.val("Solved: " + $solvedArray[91] + " time(s)");
            }
      else
           {
               var solvedBox092 = $(document.getElementById('txt_Solved092'));
               solvedBox092.val("Not Solved Yet");
           }

    //CHAPTER 9 PROBLEM 3
        if (parseInt($solvedArray[92])>0)
            {
               var solvedBox093 = $(document.getElementById('txt_Solved093'));
               solvedBox093.val("Solved: " + $solvedArray[92] + " time(s)");
               solvedBox093.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox093.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox093.css('color', 'white');
            }
      else
           {
               var solvedBox093 = $(document.getElementById('txt_Solved093'));
               solvedBox093.val("Not Solved Yet");
           }

    //CHAPTER 9 PROBLEM 4
        if (parseInt($solvedArray[93])>0)
            {
               var solvedBox094 = $(document.getElementById('txt_Solved094'));
               solvedBox094.val("Solved: " + $solvedArray[93] + " time(s)");
               solvedBox094.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox094.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox094.css('color', 'white');
            }
      else
           {
               var solvedBox094 = $(document.getElementById('txt_Solved094'));
               solvedBox094.val("Not Solved Yet");
           }

    //CHAPTER 9 PROBLEM 5
        if (parseInt($solvedArray[94])>0)
            {
               var solvedBox095 = $(document.getElementById('txt_Solved095'));
               solvedBox095.val("Solved: " + $solvedArray[94] + " time(s)");
               solvedBox095.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox095.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox095.css('color', 'white');
            }
      else
           {
               var solvedBox095 = $(document.getElementById('txt_Solved095'));
               solvedBox095.val("Not Solved Yet");
           }


    //CHAPTER 10 PROBLEM 1
        if (parseInt($solvedArray[100])>0)
            {
               var solvedBox101 = $(document.getElementById('txt_Solved101'));
               solvedBox101.val("Solved: " + $solvedArray[100] + " time(s)");
               solvedBox101.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox101.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox101.css('color', 'white');
            }
      else
           {
               var solvedBox101 = $(document.getElementById('txt_Solved101'));
               solvedBox101.val("Not Solved Yet");
           }

    //CHAPTER 10 PROBLEM 2
        if (parseInt($solvedArray[101])>0)
            {
               var solvedBox102 = $(document.getElementById('txt_Solved102'));
               solvedBox102.val("Solved: " + $solvedArray[101] + " time(s)");
               solvedBox102.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox102.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox102.css('color', 'white');
            }
      else
           {
               var solvedBox102 = $(document.getElementById('txt_Solved102'));
               solvedBox102.val("Not Solved Yet");
           }

    //CHAPTER 14 PROBLEM 1
        if (parseInt($solvedArray[140])>0)
            {
               var solvedBox141 = $(document.getElementById('txt_Solved141'));
               solvedBox141.val("Solved: " + $solvedArray[140] + " time(s)");
               solvedBox141.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox141.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox141.css('color', 'white');
            }
      else
           {
               var solvedBox141 = $(document.getElementById('txt_Solved141'));
               solvedBox141.val("Not Solved Yet");
           }

    //CHAPTER 14 PROBLEM 2
        if (parseInt($solvedArray[141])>0)
            {
               var solvedBox142 = $(document.getElementById('txt_Solved142'));
               solvedBox142.val("Solved: " + $solvedArray[141] + " time(s)");
               solvedBox142.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox142.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox142.css('color', 'white');
            }
      else
           {
               var solvedBox142 = $(document.getElementById('txt_Solved142'));
               solvedBox142.val("Not Solved Yet");
           }

    //CHAPTER 14 PROBLEM 3
        if (parseInt($solvedArray[142])>0)
            {
               var solvedBox143 = $(document.getElementById('txt_Solved143'));
               solvedBox143.val("Solved: " + $solvedArray[142] + " time(s)");
               solvedBox143.css('background', '-moz-linear-gradient(90deg, #194759, #194759)');
               solvedBox143.css('background', '-webkit-linear-gradient(#194759, #194759)');
               solvedBox143.css('color', 'white');
            }
      else
           {
               var solvedBox143 = $(document.getElementById('txt_Solved143'));
               solvedBox143.val("Not Solved Yet");
           }
     })

//Reset 011
    $("button#btn_Reset011").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[11]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=1&q2=1", false);
    xhttp.send(); 
		var solvedBox011 = $(document.getElementById('txt_Solved011'));
        solvedBox011.val("Not Solved Yet");
        solvedBox011.css('color', '#000000');
		solvedBox011.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox011.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 012
    $("button#btn_Reset012").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[12]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=1&q2=2", false);
    xhttp.send(); 
		var solvedBox012 = $(document.getElementById('txt_Solved012'));
        solvedBox012.val("Not Solved Yet");
        solvedBox012.css('color', '#000000');
		solvedBox012.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox012.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 013
    $("button#btn_Reset013").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[13]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=1&q2=3", false);
    xhttp.send(); 
		var solvedBox013 = $(document.getElementById('txt_Solved013'));
        solvedBox013.val("Not Solved Yet");
        solvedBox013.css('color', '#000000');
		solvedBox013.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox013.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 014
    $("button#btn_Reset014").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[14]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=1&q2=4", false);
    xhttp.send(); 
		var solvedBox014 = $(document.getElementById('txt_Solved014'));
        solvedBox014.val("Not Solved Yet");
        solvedBox014.css('color', '#000000');
		solvedBox014.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox014.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 021
    $("button#btn_Reset021").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[21]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=2&q2=1", false);
    xhttp.send(); 
		var solvedBox021 = $(document.getElementById('txt_Solved021'));
        solvedBox021.val("Not Solved Yet");
        solvedBox021.css('color', '#000000');
		solvedBox021.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox021.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 022
    $("button#btn_Reset022").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[22]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=2&q2=2", false);
    xhttp.send(); 
		var solvedBox022 = $(document.getElementById('txt_Solved022'));
        solvedBox022.val("Not Solved Yet");
        solvedBox022.css('color', '#000000');
		solvedBox022.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox022.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 023
    $("button#btn_Reset023").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[23]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=2&q2=3", false);
    xhttp.send(); 
		var solvedBox023 = $(document.getElementById('txt_Solved023'));
        solvedBox023.val("Not Solved Yet");
        solvedBox023.css('color', '#000000');
		solvedBox023.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox023.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 031
    $("button#btn_Reset031").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[31]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=3&q2=1", false);
    xhttp.send(); 
		var solvedBox031 = $(document.getElementById('txt_Solved031'));
        solvedBox031.val("Not Solved Yet");
        solvedBox031.css('color', '#000000');
		solvedBox031.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox031.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 032
    $("button#btn_Reset032").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[32]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=3&q2=2", false);
    xhttp.send(); 
		var solvedBox032 = $(document.getElementById('txt_Solved032'));
        solvedBox032.val("Not Solved Yet");
        solvedBox032.css('color', '#000000');
		solvedBox032.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox032.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 041
    $("button#btn_Reset041").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[41]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=4&q2=1", false);
    xhttp.send(); 
		var solvedBox041 = $(document.getElementById('txt_Solved041'));
        solvedBox041.val("Not Solved Yet");
        solvedBox041.css('color', '#000000');
		solvedBox041.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox041.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 042
    $("button#btn_Reset042").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[42]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=4&q2=2", false);
    xhttp.send(); 
		var solvedBox042 = $(document.getElementById('txt_Solved042'));
        solvedBox042.val("Not Solved Yet");
        solvedBox042.css('color', '#000000');
		solvedBox042.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox042.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 043
    $("button#btn_Reset043").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[43]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=4&q2=3", false);
    xhttp.send(); 
		var solvedBox043 = $(document.getElementById('txt_Solved043'));
        solvedBox043.val("Not Solved Yet");
        solvedBox043.css('color', '#000000');
		solvedBox043.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox043.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 044
    $("button#btn_Reset044").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[44]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=4&q2=4", false);
    xhttp.send(); 
		var solvedBox044 = $(document.getElementById('txt_Solved044'));
        solvedBox044.val("Not Solved Yet");
        solvedBox044.css('color', '#000000');
		solvedBox044.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox044.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 051
    $("button#btn_Reset051").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[51]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=5&q2=1", false);
    xhttp.send(); 
		var solvedBox051 = $(document.getElementById('txt_Solved051'));
        solvedBox051.val("Not Solved Yet");
        solvedBox051.css('color', '#000000');
		solvedBox051.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox051.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 052
    $("button#btn_Reset052").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[52]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=5&q2=2", false);
    xhttp.send(); 
		var solvedBox052 = $(document.getElementById('txt_Solved052'));
        solvedBox052.val("Not Solved Yet");
        solvedBox052.css('color', '#000000');
		solvedBox052.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox052.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 053
    $("button#btn_Reset053").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[53]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=5&q2=3", false);
    xhttp.send(); 
		var solvedBox053 = $(document.getElementById('txt_Solved053'));
        solvedBox053.val("Not Solved Yet");
        solvedBox053.css('color', '#000000');
		solvedBox053.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox053.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 061
    $("button#btn_Reset061").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[61]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=6&q2=1", false);
    xhttp.send(); 
		var solvedBox061 = $(document.getElementById('txt_Solved061'));
        solvedBox061.val("Not Solved Yet");
        solvedBox061.css('color', '#000000');
		solvedBox061.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox061.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 062
    $("button#btn_Reset062").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[62]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=6&q2=2", false);
    xhttp.send(); 
		var solvedBox062 = $(document.getElementById('txt_Solved062'));
        solvedBox062.val("Not Solved Yet");
        solvedBox062.css('color', '#000000');
		solvedBox062.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox062.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 063
    $("button#btn_Reset063").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[63]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=6&q2=3", false);
    xhttp.send(); 
		var solvedBox063 = $(document.getElementById('txt_Solved063'));
        solvedBox063.val("Not Solved Yet");
        solvedBox063.css('color', '#000000');
		solvedBox063.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox063.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 081
    $("button#btn_Reset081").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[81]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=8&q2=1", false);
    xhttp.send(); 
		var solvedBox081 = $(document.getElementById('txt_Solved081'));
        solvedBox081.val("Not Solved Yet");
        solvedBox081.css('color', '#000000');
		solvedBox081.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox081.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 082
    $("button#btn_Reset082").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[82]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=8&q2=2", false);
    xhttp.send(); 
		var solvedBox082 = $(document.getElementById('txt_Solved082'));
        solvedBox082.val("Not Solved Yet");
        solvedBox082.css('color', '#000000');
		solvedBox082.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox082.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 091
    $("button#btn_Reset091").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[91]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=9&q2=1", false);
    xhttp.send(); 
		var solvedBox091 = $(document.getElementById('txt_Solved091'));
        solvedBox091.val("Not Solved Yet");
        solvedBox091.css('color', '#000000');
		solvedBox091.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox091.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 092
    $("button#btn_Reset092").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[92]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=9&q2=2", false);
    xhttp.send(); 
		var solvedBox092 = $(document.getElementById('txt_Solved092'));
        solvedBox092.val("Not Solved Yet");
        solvedBox092.css('color', '#000000');
		solvedBox092.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox092.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 093
    $("button#btn_Reset093").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[93]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=9&q2=3", false);
    xhttp.send(); 
		var solvedBox093 = $(document.getElementById('txt_Solved093'));
        solvedBox093.val("Not Solved Yet");
        solvedBox093.css('color', '#000000');
		solvedBox093.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox093.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 094
    $("button#btn_Reset094").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[94]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=9&q2=4", false);
    xhttp.send(); 
		var solvedBox094 = $(document.getElementById('txt_Solved094'));
        solvedBox094.val("Not Solved Yet");
        solvedBox094.css('color', '#000000');
		solvedBox094.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox094.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 095
    $("button#btn_Reset095").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[95]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=9&q2=5", false);
    xhttp.send(); 
		var solvedBox095 = $(document.getElementById('txt_Solved095'));
        solvedBox095.val("Not Solved Yet");
        solvedBox095.css('color', '#000000');
		solvedBox095.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox095.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });

//Reset 101
    $("button#btn_Reset101").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[101]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=10&q2=1", false);
    xhttp.send(); 
		var solvedBox101 = $(document.getElementById('txt_Solved101'));
        solvedBox101.val("Not Solved Yet");
        solvedBox101.css('color', '#000000');
		solvedBox101.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox101.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 102
    $("button#btn_Reset102").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[102]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=10&q2=2", false);
    xhttp.send(); 
		var solvedBox102 = $(document.getElementById('txt_Solved102'));
        solvedBox102.val("Not Solved Yet");
        solvedBox102.css('color', '#000000');
		solvedBox102.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox102.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 141
    $("button#btn_Reset141").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[141]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=14&q2=1", false);
    xhttp.send(); 
		var solvedBox141 = $(document.getElementById('txt_Solved141'));
        solvedBox141.val("Not Solved Yet");
        solvedBox141.css('color', '#000000');
		solvedBox141.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox141.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 142
    $("button#btn_Reset142").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[142]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=14&q2=2", false);
    xhttp.send(); 
		var solvedBox142 = $(document.getElementById('txt_Solved142'));
        solvedBox142.val("Not Solved Yet");
        solvedBox142.css('color', '#000000');
		solvedBox142.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox142.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
//Reset 143
    $("button#btn_Reset143").click(function () {
    var $solvedArray = ""
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            $solvedArray = this.responseText.split(",");
			console.log($solvedArray[143]);
       }
    };
    xhttp.open("GET", "php/resetsolved.php?q1=14&q2=3", false);
    xhttp.send(); 
		var solvedBox143 = $(document.getElementById('txt_Solved143'));
        solvedBox143.val("Not Solved Yet");
        solvedBox143.css('color', '#000000');
		solvedBox143.css('background', '-moz-linear-gradient(90deg, #dddddd, #dddddd)');
        solvedBox143.css('background', '-webkit-linear-gradient(#dddddd, #dddddd)');
        return false;
    });
	
</script>

   <script src="js/jquery-1.11.3.min.js"></script>

<script>w3.includeHTML();</script>
   
    </body>
</html>