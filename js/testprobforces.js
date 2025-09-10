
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
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

		//NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=1&q2=1",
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
        outputBox1.val(Math.round(inputBox1.val() * 0.65));
        outputBox2.val(Math.round(inputBox1.val() * 0.61));
        outputBox1.css('background-color', '#0F2D40');
        outputBox2.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
        outputBox2.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Force'));
		var randomnumber=Math.floor(Math.random()*400)+400;
		var outputBox1 = $(document.getElementById('txt_Answer1'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
		outputBox1.val("");
        outputBox2.val("");
        inputBox1.val(randomnumber);
        outputBox1.css('background-color', '#c0c0c0');
        outputBox2.css('background-color', '#c0c0c0');
        outputBox1.css('color', 'black');
        outputBox2.css('color', 'black');
        return false;
    });

        //**************Problem 2*****************
    $("button#btn_Solve2").click(function () {
        var inputBox3 = $(document.getElementById('txt_ResForce'));
        var inputBox4 = $(document.getElementById('txt_Angle'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        		//NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=1&q2=2",
    success: function(data){
		var newNumber = "0";
		var temp = data.substring(data.length - 1, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 2, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 3, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 4, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}

		if (temp>1) {
			solvedBox2.val("Solved: " + newNumber + " times");	
		} else {
			solvedBox2.val("Solved: " + newNumber + " time");	
		}
    }
});

        // OUTPUT DATA
        outputBox3.val(Math.round(inputBox3.val() * Math.cos(inputBox4.val()/57.3)));
        outputBox4.val(Math.round(inputBox3.val() * Math.sin(inputBox4.val()/57.3)));
        outputBox3.css('background-color', '#0F2D40');
        outputBox4.css('background-color', '#0F2D40');
        outputBox3.css('color', 'white');
        outputBox4.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox3 = $(document.getElementById('txt_ResForce'));
		var randomnumber1=Math.floor(Math.random()*2000)+2000;
        var inputBox4 = $(document.getElementById('txt_Angle'));
		var randomnumber2=Math.floor(Math.random()*25)+20;
		var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
		outputBox3.val("");
        outputBox4.val("");
        inputBox3.val(randomnumber1);
        inputBox4.val(randomnumber2);
        outputBox3.css('background-color', '#c0c0c0');
        outputBox4.css('background-color', '#c0c0c0');
        outputBox3.css('color', 'black');
        outputBox4.css('color', 'black');
        return false;
    });
	
        //**************Problem 3*****************
    $("button#btn_Solve3").click(function () {
        var inputBox5 = $(document.getElementById('txt_hForce'));
        var inputBox6 = $(document.getElementById('txt_vForce'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        var outputBox6 = $(document.getElementById('txt_Answer6'));
        var solvedBox3 = $(document.getElementById('txt_Solved3'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=1&q2=3",
    success: function(data){
		var newNumber = "0";
		var temp = data.substring(data.length - 1, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 2, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 3, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 4, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}

		if (temp>1) {
			solvedBox3.val("Solved: " + newNumber + " times");	
		} else {
			solvedBox3.val("Solved: " + newNumber + " time");	
		}
    }
});

        outputBox5.val(Math.round(Math.sqrt(Math.pow(inputBox5.val(),2)+Math.pow(inputBox6.val(),2))));
        outputBox6.val(Math.round(57.3 * Math.atan(inputBox6.val()/inputBox5.val())));
        outputBox5.css('background-color', '#0F2D40');
        outputBox6.css('background-color', '#0F2D40');
        outputBox5.css('color', 'white');
        outputBox6.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem3").click(function () {
        var inputBox5 = $(document.getElementById('txt_hForce'));
		var randomnumber1=Math.floor(Math.random()*2000)+2000;
        var inputBox6 = $(document.getElementById('txt_vForce'));
		var randomnumber2=Math.floor(Math.random()*2000)+2000;
	    var outputBox5 = $(document.getElementById('txt_Answer5'));
        var outputBox6 = $(document.getElementById('txt_Answer6'));
	    outputBox5.val("");
        outputBox6.val("");
        inputBox5.val(randomnumber1);
        inputBox6.val(randomnumber2);
        outputBox5.css('background-color', '#c0c0c0');
        outputBox6.css('background-color', '#c0c0c0');
        outputBox5.css('color', 'black');
        outputBox6.css('color', 'black');
        return false;
    });

        //**************Problem 4*****************
        // SOLVE
    $("button#btn_Solve4").click(function () {
        var inputBox7 = $(document.getElementById('txt_mass'));
        var inputBox8 = $(document.getElementById('txt_slope'));
        var outputBox7 = $(document.getElementById('txt_Answer7'));
        var outputBox8 = $(document.getElementById('txt_Answer8'));
        var solvedBox4 = $(document.getElementById('txt_Solved4'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=1&q2=4",
    success: function(data){
		var newNumber = "0";
		var temp = data.substring(data.length - 1, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 2, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 3, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}
		temp = data.substring(data.length - 4, data.length);
		if (isNaN(temp)) {
		}
		else
			{
			newNumber = temp;
		}

		if (temp>1) {
			solvedBox4.val("Solved: " + newNumber + " times");	
		} else {
			solvedBox4.val("Solved: " + newNumber + " time");	
		}
    }
});

        outputBox7.val(Math.round(inputBox7.val()*9.8*Math.cos(inputBox8.val()/57.3)));
        outputBox8.val(Math.round(inputBox7.val()*9.8*Math.sin(inputBox8.val()/57.3)));
        outputBox7.css('background-color', '#0F2D40');
        outputBox8.css('background-color', '#0F2D40');
        outputBox7.css('color', 'white');
        outputBox8.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem4").click(function () {
        var inputBox7 = $(document.getElementById('txt_mass'));
        var randomnumber1=Math.floor(Math.random()*35)+55;
        var inputBox8 = $(document.getElementById('txt_slope'));
        var randomnumber2=Math.floor(Math.random()*25)+15;
        var outputBox7 = $(document.getElementById('txt_Answer7'));
        var outputBox8 = $(document.getElementById('txt_Answer8'));
        outputBox7.val("");
        outputBox8.val("");
        inputBox7.val(randomnumber1);
        inputBox8.val(randomnumber2);
        outputBox7.css('background-color', '#c0c0c0');
        outputBox8.css('background-color', '#c0c0c0');
        outputBox7.css('color', 'black');
        outputBox8.css('color', 'black');
        return false;
    });
})
