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
        var inputBox1 = $(document.getElementById('txt_Vel'));
        var inputBox2 = $(document.getElementById('txt_Radius'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=8&q2=1",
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
        outputBox1.val(Math.round(10*inputBox1.val()/57.3*inputBox2.val())/10);
        outputBox1.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Vel'));
        var randomnumber1=Math.random()*1000+3000;
        randomnumber1=Math.round(1*randomnumber1)/1;
        var inputBox2 = $(document.getElementById('txt_Radius'));
        var randomnumber2=(Math.random()*0.2)+0.4;
        randomnumber2=Math.round(100*randomnumber2)/100;
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        inputBox1.val(randomnumber1);
        inputBox2.val(randomnumber2);
        outputBox1.val("");
        outputBox1.css('background-color', '#c0c0c0');
        outputBox1.css('color', 'black');
        return false;
    });
    //**************Problem 1*****************
    $("button#btn_Solve2").click(function () {
        var inputBox3 = $(document.getElementById('txt_AngVel'));
        var inputBox4 = $(document.getElementById('txt_Radius2'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=8&q2=2",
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
        outputBox2.val(Math.round(inputBox3.val()/57.3*inputBox3.val()/57.3*inputBox4.val()*4));
        outputBox2.css('background-color', '#0F2D40');
        outputBox2.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox3 = $(document.getElementById('txt_AngVel'));
        var randomnumber3=Math.random()*500+600;
        randomnumber3=Math.round(1*randomnumber3)/1;
        var inputBox4 = $(document.getElementById('txt_Radius2'));
        var randomnumber4=(Math.random()*0.4)+1.2;
        randomnumber4=Math.round(100*randomnumber4)/100;
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
        outputBox2.val("");
        outputBox2.css('background-color', '#c0c0c0');
        outputBox2.css('color', 'black');
        return false;
    });
});