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
        var inputBox1 = $(document.getElementById('txt_Force'));
        var inputBox2 = $(document.getElementById('txt_Dist'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=6&q2=1",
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
        outputBox1.val(Math.round(100*inputBox1.val()/inputBox2.val())/100);
        outputBox1.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Force'));
        var randomnumber1=Math.random()*2+2;
		randomnumber1=Math.round(10*randomnumber1)/10;
        var inputBox2 = $(document.getElementById('txt_Dist'));
        var randomnumber2=(Math.random()*10)+8;
		randomnumber2=Math.round(1*randomnumber2)/1;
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
        var inputBox3 = $(document.getElementById('txt_xElbow'));
        var inputBox4 = $(document.getElementById('txt_yElbow'));
        var inputBox5 = $(document.getElementById('txt_xWrist'));
        var inputBox6 = $(document.getElementById('txt_yWrist'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=6&q2=2",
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
        outputBox2.val("(" + Math.round(10*(parseFloat(inputBox3.val())+0.4574*(inputBox5.val()-inputBox3.val())))/10 + ", " + Math.round(10*(parseFloat(inputBox4.val())+0.4574*(inputBox6.val()-inputBox4.val())))/10 + ")");
        outputBox2.css('background-color', '#0F2D40');
        outputBox2.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox3 = $(document.getElementById('txt_xElbow'));
        var randomnumber3=Math.random()*10+10;
		randomnumber3=Math.round(1*randomnumber3)/1;
        var inputBox4 = $(document.getElementById('txt_yElbow'));
        var randomnumber4=(Math.random()*10)+25;
		randomnumber4=Math.round(1*randomnumber4)/1;
        var inputBox5 = $(document.getElementById('txt_xWrist'));
        var randomnumber5=(Math.random()*10)+25;
		randomnumber5=Math.round(1*randomnumber5)/1;
        var inputBox6 = $(document.getElementById('txt_yWrist'));
        var randomnumber6=(Math.random()*10)+45;
		randomnumber6=Math.round(1*randomnumber6)/1;
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
		inputBox5.val(randomnumber5);
        inputBox6.val(randomnumber6);
        outputBox2.val("");
        outputBox2.css('background-color', '#c0c0c0');
        outputBox2.css('color', 'black');
        return false;
    });
			    //**************Problem 3*****************
    $("button#btn_Solve3").click(function () {
        var inputBox6 = $(document.getElementById('txt_xThigh'));
        var inputBox7 = $(document.getElementById('txt_yThigh'));
        var inputBox8 = $(document.getElementById('txt_xShank'));
        var inputBox9 = $(document.getElementById('txt_yShank'));
        var inputBox10 = $(document.getElementById('txt_xFoot'));
        var inputBox11 = $(document.getElementById('txt_yFoot'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var solvedBox3 = $(document.getElementById('txt_Solved3'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=6&q2=3",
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
        outputBox3.val("(" + Math.round(10*(inputBox6.val()*9.6+inputBox8.val()*2.9+inputBox10.val()*0.9)/13.4)/10 + ", " + Math.round(10*(inputBox7.val()*9.6+inputBox9.val()*2.9+inputBox11.val()*0.9)/13.4)/10 + ")");
        outputBox3.css('background-color', '#0F2D40');
        outputBox3.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem3").click(function () {
        var inputBox6 = $(document.getElementById('txt_xThigh'));
        var randomnumber6=Math.random()*1+2;
		randomnumber6=Math.round(10*randomnumber6)/10;
        var inputBox7 = $(document.getElementById('txt_yThigh'));
        var randomnumber7=(Math.random()*1)+3;
		randomnumber7=Math.round(10*randomnumber7)/10;
        var inputBox8 = $(document.getElementById('txt_xShank'));
        var randomnumber8=(Math.random()*1)+2;
		randomnumber8=Math.round(10*randomnumber8)/10;
        var inputBox9 = $(document.getElementById('txt_yShank'));
        var randomnumber9=(Math.random()*1)+2;
		randomnumber9=Math.round(10*randomnumber9)/10;
		 var inputBox10 = $(document.getElementById('txt_xFoot'));
        var randomnumber10=Math.random()*1+1;
		randomnumber10=Math.round(10*randomnumber10)/10;
        var inputBox11 = $(document.getElementById('txt_yFoot'));
        var randomnumber11=(Math.random()*1)+1;
		randomnumber11=Math.round(10*randomnumber11)/10;
        
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        inputBox6.val(randomnumber6);
        inputBox7.val(randomnumber7);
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