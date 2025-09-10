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
        var inputBox1 = $(document.getElementById('txt_CD'));
        var inputBox2 = $(document.getElementById('txt_CL'));
        var inputBox3 = $(document.getElementById('txt_FArea'));
        var inputBox4 = $(document.getElementById('txt_Area'));
        var inputBox5= $(document.getElementById('txt_Density'));
        var inputBox6 = $(document.getElementById('txt_Vel'));
        var inputBox7 = $(document.getElementById('txt_Wind'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //Number of times solved
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=10&q2=1",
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
        outputBox1.val(Math.round(1*0.5*inputBox1.val()*inputBox3.val()*inputBox5.val()*Math.pow((parseFloat(inputBox6.val())+parseFloat(inputBox7.val())),2)/1000)/1);
        outputBox1.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
		outputBox2.val(Math.round(1*0.5*inputBox2.val()*inputBox4.val()*inputBox5.val()*Math.pow((parseFloat(inputBox6.val())+parseFloat(inputBox7.val())),2)/1000)/1);
        outputBox2.css('background-color', '#0F2D40');
        outputBox2.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_CD'));
        var randomnumber1=Math.random()*0.1+0.1;
		randomnumber1=Math.round(100*randomnumber1)/100;
        var inputBox2 = $(document.getElementById('txt_CL'));
        var randomnumber2=(Math.random()*0.5)+0.8;
		randomnumber2=Math.round(100*randomnumber2)/100;
        var inputBox3 = $(document.getElementById('txt_FArea'));
        var randomnumber3=Math.random()*20+80;
		randomnumber3=Math.round(1*randomnumber3)/1;
        var inputBox4 = $(document.getElementById('txt_Area'));
        var randomnumber4=Math.random()*150+850;
		randomnumber4=Math.round(1*randomnumber4)/1;
        var inputBox5 = $(document.getElementById('txt_Density'));
        var randomnumber5=Math.random()*0.4+0.8;
		randomnumber5=Math.round(100*randomnumber5)/100;
        var inputBox6 = $(document.getElementById('txt_Vel'));
        var randomnumber6=Math.random()*30+105;
		randomnumber6=Math.round(1*randomnumber6)/1;
        var inputBox7 = $(document.getElementById('txt_Wind'));
        var randomnumber7=Math.random()*20+1;
		randomnumber7=Math.round(1*randomnumber7)/1;
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        inputBox1.val(randomnumber1);
        inputBox2.val(randomnumber2);
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
        inputBox5.val(randomnumber5);
        inputBox6.val(randomnumber6);
        inputBox7.val(randomnumber7);
        outputBox1.val("");
        outputBox1.css('background-color', '#c0c0c0');
        outputBox1.css('color', 'black');
        outputBox2.val("");
        outputBox2.css('background-color', '#c0c0c0');
        outputBox2.css('color', 'black');
        return false;
    });
	
		    //**************Problem 2*****************
    $("button#btn_Solve2").click(function () {
        var inputBox8 = $(document.getElementById('txt_Angle'));
        var inputBox9 = $(document.getElementById('txt_CD2'));
        var inputBox10 = $(document.getElementById('txt_Density2'));
        var inputBox11 = $(document.getElementById('txt_FArea2'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //Number of times solved
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=10&q2=2",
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
outputBox3.val(Math.round(10*Math.sqrt((19.6*75*Math.sin(inputBox8.val()/57.3))/(inputBox9.val()*inputBox10.val()*inputBox11.val())))/10);
        outputBox3.css('background-color', '#0F2D40');
        outputBox3.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox8 = $(document.getElementById('txt_Angle'));
        var randomnumber8=Math.random()*30+10;
		randomnumber8=Math.round(1*randomnumber8)/1;
        var inputBox9 = $(document.getElementById('txt_CD2'));
        var randomnumber9=Math.random()*0.2+0.8;
		randomnumber9=Math.round(100*randomnumber9)/100;
        var inputBox10 = $(document.getElementById('txt_Density2'));
        var randomnumber10=Math.random()*0.4+0.8;
		randomnumber10=Math.round(100*randomnumber10)/100;
        var inputBox11 = $(document.getElementById('txt_FArea2'));
        var randomnumber11=Math.random()*0.3+0.8;
		randomnumber11=Math.round(100*randomnumber11)/100;
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        inputBox8.val(randomnumber8);
        inputBox9.val(randomnumber9);
        inputBox10.val(randomnumber10);
        inputBox11.val(randomnumber11);
        outputBox3.val("");
        outputBox3.css('background-color', '#c0c0c0');
        outputBox3.css('color', 'black');
        return false;
    });
});