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
        die("Redirecting to login/login.php");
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

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
    <script language="javascript" type="text/javascript" src="js/probangularkinematics.js"></script>
	<script src="js/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	
	<style>
		@media (max-width: 1000px) {
			.grid-container  {
			grid-template-areas: 'header' 
			'left'  
			'middle' 
			'footer';
		}
			h3 { margin-top: 70px; }
	</style>

    <title>Survey</title>

    <link href="css/style.php" rel="stylesheet" type="text/css" />

	<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'UA-109277761-1');
</script>
</head>

<body>
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement</div>
		<p>Survey</p>
		<div w3-include-html="navbarcss.html"></div>
    </div>
	
	<div class="left">

<h3>Post-graduation Plans</h3>

Drag and drop to rank your <b>top 3 interests</b> for what you would like to do post-graduation?<br>
This is to help guide future examples withing the text.  Only the top three cells will be included in your ranking.  You do not need to rank all of the activites<br>
    <input id="changevalues1" type="text" style="width:460px" value="" />


<ul id="list1">
    <li class="sortlist" id="Chiropractic School">Chiropractic School</li>
    <li class="sortlist" id="Dental School">Dental School</li>
    <li class="sortlist" id="Masters Degree">Master's Degree</li>
    <li class="sortlist" id="Medical School">Medical School</li>
    <li class="sortlist" id="No Further Schooling">No Further Schooling</li>
    <li class="sortlist" id="Optometry School">Optometry School</li>
    <li class="sortlist" id="Osteopathic Medicine">Osteopathic Medicine</li>
    <li class="sortlist" id="Other">Other</li>
	<li class="sortlist" id="Physical Therapy">Physical Therapy</li>
    <li class="sortlist" id="Physician Assistant">Physician Assistant</li>
    <li class="sortlist" id="Podiatry School">Podiatry School</li>
</ul>

			</div>
			<div class="middle">

<h3>Interests Survey</h3>
Drag and drop to rank the <b>top 3 activities</b> in terms of your interest in them?<br>
This is to help guide future examples withing the text. Only the top three cells will be included in your ranking. You do not need to rank all of the activites<br>
<input id="changevalues2" type="text" style="width:460px" value="" />

<ul id="list2">
    <li class="sortlist" id="Baseball">Baseball</li>
    <li class="sortlist" id="Basketball">Basketball</li>
    <li class="sortlist" id="Cycling">Cycling</li>
    <li class="sortlist" id="Dance">Dance</li>
    <li class="sortlist" id="Football">Football</li>
    <li class="sortlist" id="Golf">Golf</li>
    <li class="sortlist" id="Ice Hockey">Ice Hockey</li>
    <li class="sortlist" id="Rock Climbing">Rock Climbing</li>
    <li class="sortlist" id="Rugby">Rugby</li>
    <li class="sortlist" id="Soccer">Soccer</li>
    <li class="sortlist" id="Softball">Softball</li>
    <li class="sortlist" id="Swimming-Diving">Swimming-Diving</li>
    <li class="sortlist" id="Tennis">Tennis</li>
    <li class="sortlist" id="Track and Field">Track and Field</li>
    <li class="sortlist" id="Triathlon">Triathlon</li>
    <li class="sortlist" id="Volleyball">Volleyball</li>
</ul>
			   <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
               <p>&nbsp;</p>
            </div>
    
<div class="footer">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
            </div>
            <hr>
        </div>



<!--   General Sorting  -->
<script>
function sortable(rootEl, onUpdate){
    var dragEl, nextEl;

    // Делаем всех детей перетаскиваемыми
    [].slice.call(rootEl.children).forEach(function (itemEl){
        itemEl.draggable = true;
    });

    // Фнукция отвечающая за сортировку
    function _onDragOver(evt){
        evt.preventDefault();
        evt.dataTransfer.dropEffect = 'move';

        var target = evt.target;
        if( target && target !== dragEl && target.nodeName == 'LI' ){
            // Сортируем
            rootEl.insertBefore(dragEl, rootEl.children[0] !== target && target.nextSibling || target);
        }
    }

    // Окончание сортировки
    function _onDragEnd(evt){
        evt.preventDefault();

        dragEl.classList.remove('ghost');
        rootEl.removeEventListener('dragover', _onDragOver, false);
        rootEl.removeEventListener('dragend', _onDragEnd, false);

        if( nextEl !== dragEl.nextSibling ){
            // Сообщаем об окончании сортировки
            onUpdate(dragEl);
        }
    }

    // Начало сортировки
    rootEl.addEventListener('dragstart', function (evt){
        dragEl = evt.target; // Запоминаем элемент который будет перемещать
        nextEl = dragEl.nextSibling;

        // Ограничиваем тип перетаскивания
        evt.dataTransfer.effectAllowed = 'move';
        evt.dataTransfer.setData('Text', dragEl.textContent);

        // Пописываемся на события при dnd
        rootEl.addEventListener('dragover', _onDragOver, false);
        rootEl.addEventListener('dragend', _onDragEnd, false);

        setTimeout(function (){
            // Если выполнить данное действие без setTimeout, то
            // перетаскиваемый объект, будет иметь этот класс.
            dragEl.classList.add('ghost');
        }, 0)
    }, false);
}

// Sorting script for schooling
sortable( document.getElementById('list1'), function (item){

var lis = document.getElementById("list1").getElementsByTagName("li");

getValues1(lis[0].id,lis[1].id,lis[2].id);
});

//Schooling
function getValues1(val1, val2, val3) {
		var values1 = [];
		values1[0] = val1;
		values1[1] = val2;
		values1[2] = val3;

		$newText = "1. " + values1[0] + ", 2. " + values1[1] + ", 3. " + values1[2]
		console.log($newText);
		$('#changevalues1').val($newText);

	$.ajax({
		type: "GET",
		url: "php/interests.php?q1=" + values1[0] + "&q2=" +values1[1] + "&q3=" +values1[2],
		success: function(data){
			console.log(data);
			return;
		}
	});
}

// Sorting script for activities
sortable( document.getElementById('list2'), function (item){

var lis = document.getElementById("list2").getElementsByTagName("li");

getValues2(lis[0].id,lis[1].id,lis[2].id);
});

//Activities
function getValues2(val1, val2, val3) {
		var values2 = [];
		values2[0] = val1;
		values2[1] = val2;
		values2[2] = val3;

		$newText = "1. " + values2[0] + ", 2. " + values2[1] + ", 4. " + values2[2]
		console.log($newText);
		$('#changevalues2').val($newText);

	$.ajax({
		type: "GET",
		url: "php/activities.php?q1=" + values2[0] + "&q2=" +values2[1] + "&q3=" +values2[2],
		success: function(data){
			//console.log(data);
			return;
		}
	});
}
</script>





 <style type="text/css">
    .sortlist{
        background:gray;
        color:#ffffff;
        margin:3px 0;
        cursor:move;
        width:200px;
        padding:10px;
		border-radius:5px;
		list-style-type: none;
    }

	.sortlist:hover{
		background:#3E8C84;
	}


.ghost {

}
}
 </style>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/jquery-1.11.3.min.js"></script>
	<script src="js/bootstrap.js"></script>
	<script type="text/javascript" src="https://ajax.googleapis.com/ajax/libs/jquery/3.3.1/jquery.min.js"></script>
    <script>w3.includeHTML();</script>
</body>

</html>
