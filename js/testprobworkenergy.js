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
        var inputBox1 = $(document.getElementById('txt_Weight'));
        var inputBox2 = $(document.getElementById('txt_Disp'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=5&q2=1",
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
        outputBox1.val(Math.round(inputBox1.val()*4.45*inputBox2.val()/100));
        outputBox2.val(Math.round(inputBox1.val()*(-4.45)*inputBox2.val()/100));

        outputBox1.css('background-color', '#0F2D40');
        outputBox2.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
        outputBox2.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Weight'));
        var randomnumber1=Math.floor(Math.random()*100+110);
        var inputBox2 = $(document.getElementById('txt_Disp'));
        var randomnumber2=Math.floor(Math.random()*11)+35;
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
        var inputBox3 = $(document.getElementById('txt_Weight2'));
        var inputBox4 = $(document.getElementById('txt_Height2'));
        var inputBox5 = $(document.getElementById('txt_Vel2'));
        var inputBox6 = $(document.getElementById('txt_Stretch'));
        var inputBox7 = $(document.getElementById('txt_Stiffness'));
		
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        var outputBox6 = $(document.getElementById('txt_Answer6'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=5&q2=2",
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
        outputBox3.val(Math.round(9.8 * (inputBox3.val()/2.2) * inputBox4.val()));
        outputBox4.val(Math.round( 0.5 * (inputBox3.val()/2.2) * inputBox5.val() * inputBox5.val()));
        outputBox5.val(Math.round( 0.5 * (inputBox7.val()*1000) * inputBox6.val() * inputBox6.val()/10000));
        outputBox6.val(Math.round(parseFloat(outputBox3.val()) + parseFloat(outputBox4.val()) + parseFloat(outputBox5.val())));
        outputBox3.css('background-color', '#0F2D40');
        outputBox4.css('background-color', '#0F2D40');
        outputBox5.css('background-color', '#0F2D40');
        outputBox6.css('background-color', '#0F2D40');
        outputBox3.css('color', 'white');
        outputBox4.css('color', 'white');
        outputBox5.css('color', 'white');
        outputBox6.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox3 = $(document.getElementById('txt_Weight2'));
        var randomnumber3=Math.random()*30+110;
        randomnumber3 = Math.round(1*randomnumber3)/1;

        var inputBox4 = $(document.getElementById('txt_Height2'));
        var randomnumber4=Math.random()*2+2.5;
        randomnumber4 = Math.round(10*randomnumber4)/10;

        var inputBox5 = $(document.getElementById('txt_Vel2'));
        var randomnumber5=Math.random()*2+3;
        randomnumber5 = Math.round(10*randomnumber5)/10;

        var inputBox6 = $(document.getElementById('txt_Stretch'));
        var randomnumber6=Math.random()*10+10;
        randomnumber6 = Math.round(1*randomnumber6)/1;

        var inputBox7 = $(document.getElementById('txt_Stiffness'));
        var randomnumber7=Math.random()*10+30;
        randomnumber7 = Math.round(1*randomnumber7)/1;

        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        var outputBox6 = $(document.getElementById('txt_Answer6'));
        outputBox3.val("");
        outputBox4.val("");
        outputBox5.val("");
        outputBox6.val("");
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
        inputBox5.val(randomnumber5);
        inputBox6.val(randomnumber6);
        inputBox7.val(randomnumber7);
        outputBox3.css('background-color', '#c0c0c0');
        outputBox4.css('background-color', '#c0c0c0');
        outputBox5.css('background-color', '#c0c0c0');
        outputBox6.css('background-color', '#c0c0c0');
        outputBox3.css('color', 'black');
        outputBox4.css('color', 'black');
        outputBox5.css('color', 'black');
        outputBox6.css('color', 'black');
        return false;
    });
	    //**************Problem 3*****************
    $("button#btn_Solve3").click(function () {
        var inputBox8 = $(document.getElementById('txt_Force'));
        var inputBox9 = $(document.getElementById('txt_Time'));
        var inputBox10 = $(document.getElementById('txt_Disp2'));
        var outputBox7 = $(document.getElementById('txt_Answer7'));
        var solvedBox3 = $(document.getElementById('txt_Solved3'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=5&q2=3",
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
        outputBox7.val(Math.round(inputBox8.val()*inputBox10.val()/inputBox9.val()));
        outputBox7.css('background-color', '#0F2D40');
        outputBox7.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem3").click(function () {
        var inputBox8 = $(document.getElementById('txt_Force'));
        var randomnumber8=Math.random()*150+300;
        randomnumber8 = Math.round(1*randomnumber8)/1;
        var inputBox9 = $(document.getElementById('txt_Time'));
        var randomnumber9=Math.random()*0.4+0.3;
        randomnumber9 = Math.round(10*randomnumber9)/10;
        var inputBox10 = $(document.getElementById('txt_Disp2'));
        var randomnumber10=Math.random()*0.3+0.4;
        randomnumber10 = Math.round(10*randomnumber10)/10;
        var outputBox7 = $(document.getElementById('txt_Answer7'));
        inputBox8.val(randomnumber8);
        inputBox9.val(randomnumber9);
        inputBox10.val(randomnumber10);
        outputBox7.val("");
        outputBox7.css('background-color', '#c0c0c0');
        outputBox7.css('color', 'black');
        return false;
    });

});