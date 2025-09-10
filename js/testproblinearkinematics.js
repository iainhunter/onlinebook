// main functions
$(document).ready(function () {

	"use strict";
    // ANIMATE THE HEADER
    $("div.inf").fadeTo(1000, 0.25, function () { $("div.inf").fadeTo(500, 1.00); });

    // TOGGLE ARTICLE
    $("div.panel").slideToggle("slow");

    // TOGGLE INSTRUCTION PANELS
    //**************Problem 1*****************
    $("div.inf#inf1").click(function ()
	{ $("div.panel#panel1").slideToggle("slow"); });
    
    //**************Problem 2*****************
    $("div.inf#inf2").click(function ()
	{ $("div.panel#panel2").slideToggle("slow"); });

    //**************Problem 3*****************
    $("div.inf#inf3").click(function ()
        { $("div.panel#panel3").slideToggle("slow"); });

    //**************Problem 4*****************
    $("div.inf#inf4").click(function ()
        { $("div.panel#panel4").slideToggle("slow"); });


    // CALCULATIONS
    //**************Problem 1*****************
    $("button#btn_Solve1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Dist'));
		var inputBox2 = $(document.getElementById('txt_Disp'));
		var inputBox3 = $(document.getElementById('txt_Yards'));
		var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=2&q2=1",
    success: function(data){
		var newNumber = "0";
		var temp = data.substring(data.length - 1, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		temp = data.substring(data.length - 2, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		temp = data.substring(data.length - 3, data.length);
		if (isNaN(temp)) {} else {newNumber = temp;}
		temp = data.substring(data.length - 4, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		if (temp>1) {solvedBox1.val("Solved: " + newNumber + " times");	
		} else {solvedBox1.val("Solved: " + newNumber + " time");}
    }
});

	// OUTPUT DATA
        outputBox1.val(Math.round(inputBox1.val()));
        outputBox2.val(Math.round(inputBox2.val()));
        outputBox3.val(Math.round(10*(inputBox2.val() * Math.cos(inputBox3.val()/57.3)))/10);
        outputBox1.css('background-color', '#0F2D40');
        outputBox2.css('background-color', '#0F2D40');
        outputBox3.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
        outputBox2.css('color', 'white');
        outputBox3.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Dist'));
        var inputBox2 = $(document.getElementById('txt_Disp'));
        var inputBox3 = $(document.getElementById('txt_Yards'));
        var randomnumber1=Math.floor(Math.random()*20)+20;
        var randomnumber2=Math.floor(Math.random()*15)+5;
        var randomnumber3=Math.floor(Math.random()*30)+10;
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        outputBox1.val("");
        outputBox2.val("");
        outputBox3.val("");
        inputBox1.val(randomnumber1);
        inputBox2.val(randomnumber2);
        inputBox3.val(randomnumber3);
        outputBox1.css('background-color', '#c0c0c0');
        outputBox2.css('background-color', '#c0c0c0');
        outputBox3.css('background-color', '#c0c0c0');
        outputBox1.css('color', 'black');
        outputBox2.css('color', 'black');
        outputBox3.css('color', 'black');
        return false;
    });

        //**************Problem 2*****************
    $("button#btn_Solve2").click(function () {
        var inputBox4 = $(document.getElementById('txt_Accel'));
        var inputBox5 = $(document.getElementById('txt_Time'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=2&q2=2",
    success: function(data){
		var newNumber = "0";
		var temp = data.substring(data.length - 1, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		temp = data.substring(data.length - 2, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		temp = data.substring(data.length - 3, data.length);
		if (isNaN(temp)) {} else {newNumber = temp;}
		temp = data.substring(data.length - 4, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		if (temp>1) {solvedBox2.val("Solved: " + newNumber + " times");	
		} else {solvedBox2.val("Solved: " + newNumber + " time");}
    }
});

        // OUTPUT DATA
        outputBox4.val(Math.round(10*(0.5 * inputBox4.val() * Math.pow(inputBox5.val(),2)))/10);
        outputBox4.css('background-color', '#0F2D40');
        outputBox4.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox4 = $(document.getElementById('txt_Accel'));
        var randomnumber1=Math.random()*1+1.5;
        randomnumber1 = Math.round(10*randomnumber1)/10;
        var inputBox5 = $(document.getElementById('txt_Time'));
        var randomnumber2=Math.random()*1+1.8;
        randomnumber2 = Math.round(10*randomnumber2)/10;
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        outputBox4.val("");
        outputBox5.val("");
        inputBox4.val(randomnumber1);
        inputBox5.val(randomnumber2);
        outputBox4.css('background-color', '#c0c0c0');
        outputBox5.css('background-color', '#c0c0c0');
        outputBox4.css('color', 'black');
        outputBox5.css('color', 'black');
        return false;
    });
	
        //**************Problem 3*****************
    $("button#btn_Solve3").click(function () {
        var inputBox6 = $(document.getElementById('txt_200Time'));
        var outputBox6 = $(document.getElementById('txt_Answer6'));
        var outputBox7 = $(document.getElementById('txt_Answer7'));
        var solvedBox3 = $(document.getElementById('txt_Solved3'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=2&q2=3",
    success: function(data){
		var newNumber = "0";
		var temp = data.substring(data.length - 1, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		temp = data.substring(data.length - 2, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		temp = data.substring(data.length - 3, data.length);
		if (isNaN(temp)) {} else {newNumber = temp;}
		temp = data.substring(data.length - 4, data.length);
		if (isNaN(temp)) {}	else {newNumber = temp;}
		if (temp>1) {solvedBox3.val("Solved: " + newNumber + " times");	
		} else {solvedBox3.val("Solved: " + newNumber + " time");}
    }
});
		
        outputBox6.val(Math.round(100*200/inputBox6.val())/100);
        outputBox7.val(Math.round(100*200/inputBox6.val()*3600/1609.344)/100);
        outputBox6.css('background-color', '#0F2D40');
        outputBox7.css('background-color', '#0F2D40');
        outputBox6.css('color', 'white');
        outputBox7.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem3").click(function () {
        var inputBox6 = $(document.getElementById('txt_200Time'));
        var randomnumber1=(Math.random()*1)+19.19;
        randomnumber1 = Math.round(100*randomnumber1)/100;
	var outputBox6 = $(document.getElementById('txt_Answer6'));
        var outputBox7 = $(document.getElementById('txt_Answer7'));
	outputBox6.val("");
        outputBox7.val("");
        inputBox6.val(randomnumber1);
        outputBox6.css('background-color', '#c0c0c0');
        outputBox7.css('background-color', '#c0c0c0');
        outputBox6.css('color', 'black');
        outputBox7.css('color', 'black');
        return false;
    });
});
