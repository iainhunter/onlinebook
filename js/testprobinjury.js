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
        var inputBox1 = $(document.getElementById('txt_Area'));
        var inputBox2 = $(document.getElementById('txt_Force'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
		var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=14&q2=1",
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
        outputBox1.val(Math.round(100*inputBox2.val()/(inputBox1.val()*100))/100);
        outputBox1.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Area'));
        var randomnumber1=Math.random()*0.15+0.25;
		randomnumber1=Math.round(100*randomnumber1)/100;
        var inputBox2 = $(document.getElementById('txt_Force'));
        var randomnumber2=Math.floor(Math.random()*500)+2000;
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        inputBox1.val(randomnumber1);
        inputBox2.val(randomnumber2);
        outputBox1.val("");
        outputBox1.css('background-color', '#c0c0c0');
        outputBox1.css('color', 'black');
        return false;
    });
	
		    //**************Problem 2*****************
    $("button#btn_Solve2").click(function () {
        var inputBox3 = $(document.getElementById('txt_Old'));
        var inputBox4 = $(document.getElementById('txt_New'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
		
		
		var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=14&q2=2",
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
        outputBox2.val(Math.round((inputBox4.val()-inputBox3.val())/inputBox3.val()*100));
        outputBox2.css('background-color', '#0F2D40');
        outputBox2.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox3 = $(document.getElementById('txt_Old'));
        var randomnumber3=Math.random()*2+20;
		randomnumber3=Math.round(10*randomnumber3)/10;
        var inputBox4 = $(document.getElementById('txt_New'));
        var randomnumber4=Math.random()*2+22;
		randomnumber4=Math.round(10*randomnumber4)/10;
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
        outputBox2.val("");
        outputBox2.css('background-color', '#c0c0c0');
        outputBox2.css('color', 'black');
        return false;
    });
	
    //**************Problem 3*****************
    $("button#btn_Solve3").click(function () {
        var inputBox5 = $(document.getElementById('txt_Stress'));
        var inputBox6 = $(document.getElementById('txt_Strain'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
		var solvedBox3 = $(document.getElementById('txt_Solved3'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=14&q2=3",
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
		
		
	// OUTPUT DATA
        outputBox3.val(Math.round(inputBox5.val()/inputBox6.val() * 100));
        outputBox3.css('background-color', '#0F2D40');
        outputBox3.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem3").click(function () {
        var inputBox5 = $(document.getElementById('txt_Stress'));
        var randomnumber5=Math.round(Math.random()*10+45);
        var inputBox6 = $(document.getElementById('txt_Strain'));
        var randomnumber6=Math.floor(Math.random()*6)+9;
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        inputBox5.val(randomnumber5);
        inputBox6.val(randomnumber6);
        outputBox3.val("");
        outputBox3.css('background-color', '#c0c0c0');
        outputBox3.css('color', 'black');
        return false;
    });
});