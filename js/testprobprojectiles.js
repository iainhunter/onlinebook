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
        var inputBox2 = $(document.getElementById('txt_Angle'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
	// OUTPUT DATA
        outputBox1.val(Math.round(10*inputBox1.val() * Math.cos(inputBox2.val()/57.3))/10);
        outputBox2.val(Math.round(10*inputBox1.val() * Math.sin(inputBox2.val()/57.3))/10);

        outputBox1.css('background-color', '#0F2D40');
        outputBox2.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
        outputBox2.css('color', 'white');
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=3&q2=1",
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
		
    });
	
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Vel'));
        var randomnumber1=Math.random()*5+8;
        randomnumber1 = Math.round(10*randomnumber1)/10;
        var inputBox2 = $(document.getElementById('txt_Angle'));
        var randomnumber2=Math.floor(Math.random()*15)+30;
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        inputBox1.val(randomnumber1);
        inputBox2.val(randomnumber2);
        outputBox1.val("");
        outputBox2.val("");
        outputBox1.css('background-color', '#c0c0c0');
        outputBox2.css('background-color', '#c0c0c0');
        outputBox1.css('color', 'black');
        outputBox2.css('color', 'black');
        return false;
    });

        //**************Problem 2*****************
    $("button#btn_Solve2").click(function () {
        var inputBox3 = $(document.getElementById('txt_Vel2'));
        var inputBox4 = $(document.getElementById('txt_Angle2'));
        var inputBox5 = $(document.getElementById('txt_Height'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=3&q2=2",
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
        outputBox3.val(Math.pow(inputBox3.val()*Math.sin(inputBox4.val()/57.3),2)/2/9.8 + parseFloat(inputBox5.val()));
        outputBox3.val(Math.round(10*outputBox3.val())/10);
        outputBox4.val((((inputBox3.val() * Math.sin(inputBox4.val() / 57.3)) + Math.sqrt(Math.pow((inputBox3.val() * Math.sin(inputBox4.val() / 57.3)),2) + 2 * 9.8 * parseFloat(inputBox5.val()))) / 9.8));
        outputBox4.val(Math.round(100*outputBox4.val())/100);
        outputBox5.val(inputBox3.val()*Math.cos(inputBox4.val()/57.3)*(((inputBox3.val() * Math.sin(inputBox4.val() / 57.3)) + Math.sqrt(Math.pow((inputBox3.val() * Math.sin(inputBox4.val() / 57.3)),2) + 2 * 9.8 * parseFloat(inputBox5.val()))) / 9.8));
        outputBox5.val(Math.round(100*outputBox5.val())/100);
        outputBox3.css('background-color', '#0F2D40');
        outputBox4.css('background-color', '#0F2D40');
        outputBox5.css('background-color', '#0F2D40');
        outputBox3.css('color', 'white');
        outputBox4.css('color', 'white');
        outputBox5.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox3 = $(document.getElementById('txt_Vel2'));
        var randomnumber3=Math.random()*5+8;
        randomnumber3 = Math.round(10*randomnumber3)/10;

        var inputBox4 = $(document.getElementById('txt_Angle2'));
        var randomnumber4=Math.random()*15+30;
        randomnumber4 = Math.round(1*randomnumber4)/1;

        var inputBox5 = $(document.getElementById('txt_Height'));
        var randomnumber5=Math.random()*0.5+1.8;
        randomnumber5 = Math.round(100*randomnumber5)/100;

        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        outputBox3.val("");
        outputBox4.val("");
        outputBox5.val("");
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
        inputBox5.val(randomnumber5);
        outputBox3.css('background-color', '#c0c0c0');
        outputBox4.css('background-color', '#c0c0c0');
        outputBox5.css('background-color', '#c0c0c0');
        outputBox3.css('color', 'black');
        outputBox4.css('color', 'black');
        outputBox5.css('color', 'black');
        return false;
    });
});