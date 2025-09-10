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

    //**************Problem 5*****************
    $("div.inf#inf5").click(function ()
        { $("div.panel#panel5").slideToggle("slow"); });


    // CALCULATIONS
	    //**************Problem 1*****************
    $("button#btn_Solve1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Mass'));
        var inputBox2 = $(document.getElementById('txt_Radius'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=9&q2=1",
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
        outputBox1.val(Math.round(1000*inputBox1.val()*Math.pow(inputBox2.val()/100,2))/1000);
        outputBox1.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_Mass'));
        var randomnumber1=Math.random()*2+1;
		randomnumber1=Math.round(10*randomnumber1)/10;
        var inputBox2 = $(document.getElementById('txt_Radius'));
        var randomnumber2=(Math.random()*20)+5;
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
        var inputBox3 = $(document.getElementById('txt_Weight'));
        var inputBox4 = $(document.getElementById('txt_AngVel'));
        var inputBox5 = $(document.getElementById('txt_Radius2'));
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=9&q2=2",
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
        outputBox2.val(Math.round(1*inputBox3.val()/2.2*inputBox4.val()/57.3*Math.pow(inputBox5.val(),2))/1);
        outputBox2.css('background-color', '#0F2D40');
        outputBox2.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem2").click(function () {
        var inputBox3 = $(document.getElementById('txt_Weight'));
        var randomnumber3=Math.random()*40+110;
		randomnumber3=Math.round(1*randomnumber3)/1;
        var inputBox4 = $(document.getElementById('txt_AngVel'));
        var randomnumber4=(Math.random()*300)+1000;
		randomnumber4=Math.round(1*randomnumber4)/1;
        var inputBox5 = $(document.getElementById('txt_Radius2'));
        var randomnumber5=(Math.random()*0.1)+0.2;
		randomnumber5=Math.round(100*randomnumber5)/100;
        var outputBox2 = $(document.getElementById('txt_Answer2'));
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
		inputBox5.val(randomnumber5);
        outputBox2.val("");
        outputBox2.css('background-color', '#c0c0c0');
        outputBox2.css('color', 'black');
        return false;
    });
			    //**************Problem 3*****************
    $("button#btn_Solve3").click(function () {
        var inputBox6 = $(document.getElementById('txt_AngVel2'));
        var inputBox7 = $(document.getElementById('txt_AngVel3'));
        var inputBox8 = $(document.getElementById('txt_Time'));
        var inputBox9 = $(document.getElementById('txt_Inertia'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var solvedBox3 = $(document.getElementById('txt_Solved3'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=9&q2=3",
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
        outputBox3.val(Math.round(10*inputBox9.val()*(inputBox7.val()-inputBox6.val())/inputBox8.val()/57.3)/10);
        outputBox3.css('background-color', '#0F2D40');
        outputBox3.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem3").click(function () {
        var inputBox6 = $(document.getElementById('txt_AngVel2'));
        var randomnumber6=Math.random()*100+400;
		randomnumber6=Math.round(1*randomnumber6)/1;
        var inputBox7 = $(document.getElementById('txt_AngVel3'));
        var randomnumber7=(Math.random()*200)+900;
		randomnumber7=Math.round(1*randomnumber7)/1;
        var inputBox8 = $(document.getElementById('txt_Time'));
        var randomnumber8=(Math.random()*2)+3.5;
		randomnumber8=Math.round(10*randomnumber8)/10;
        var inputBox9 = $(document.getElementById('txt_Inertia'));
        var randomnumber9=(Math.random()*15)+15;
		randomnumber9=Math.round(1*randomnumber9)/1;
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        inputBox6.val(randomnumber6);
        inputBox7.val(randomnumber7);
		inputBox8.val(randomnumber8);
        inputBox9.val(randomnumber9);
        outputBox3.val("");
        outputBox3.css('background-color', '#c0c0c0');
        outputBox3.css('color', 'black');
        return false;
    });
	
	//**************Problem 4*****************
    $("button#btn_Solve4").click(function () {
        var inputBox10 = $(document.getElementById('txt_AngVel4'));
        var inputBox11 = $(document.getElementById('txt_Time2'));
        var inputBox12 = $(document.getElementById('txt_Inertia3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var solvedBox4 = $(document.getElementById('txt_Solved4'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q9=5&q2=4",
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
		if (temp>1) {solvedBox4.val("Solved: " + newNumber + " times");	
		} else {solvedBox4.val("Solved: " + newNumber + " time");}
    }
});

	// OUTPUT DATA
        outputBox4.val(Math.round(10*(-inputBox10.val()/57.3*inputBox12.val()/inputBox11.val()))/10);
        outputBox4.css('background-color', '#0F2D40');
        outputBox4.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem4").click(function () {
        var inputBox10 = $(document.getElementById('txt_AngVel4'));
        var randomnumber10=Math.random()*300+300;
		randomnumber10=Math.round(1*randomnumber10)/1;
        var inputBox11 = $(document.getElementById('txt_Time2'));
        var randomnumber11=(Math.random()*0.3)+0.2;
		randomnumber11=Math.round(10*randomnumber11)/10;
        var inputBox12 = $(document.getElementById('txt_Inertia3'));
        var randomnumber12=(Math.random()*0.6)+0.2;
		randomnumber12=Math.round(10*randomnumber12)/10;
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        inputBox10.val(randomnumber10);
        inputBox11.val(randomnumber11);
		inputBox12.val(randomnumber12);
        outputBox4.val("");
        outputBox4.css('background-color', '#c0c0c0');
        outputBox4.css('color', 'black');
        return false;
    });
	
	//**************Problem 4*****************
    $("button#btn_Solve5").click(function () {
        var inputBox13 = $(document.getElementById('txt_Mass2'));
        var inputBox14 = $(document.getElementById('txt_Radius4'));
        var inputBox15 = $(document.getElementById('txt_Radius5'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        var solvedBox5 = $(document.getElementById('txt_Solved5'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=9&q2=5",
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
		if (temp>1) {solvedBox5.val("Solved: " + newNumber + " times");	
		} else {solvedBox5.val("Solved: " + newNumber + " time");}
    }
});

	// OUTPUT DATA
        outputBox5.val(Math.round(100*inputBox13.val()*Math.pow(inputBox14.val(),2)+100*inputBox13.val()*Math.pow(inputBox15.val(),2))/100);
        outputBox5.css('background-color', '#0F2D40');
        outputBox5.css('color', 'white');
		return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem5").click(function () {
        var inputBox13 = $(document.getElementById('txt_Mass2'));
        var randomnumber13=Math.random()*0.1+0.75;
		randomnumber13=Math.round(100*randomnumber13)/100;
        var inputBox14 = $(document.getElementById('txt_Radius4'));
        var randomnumber14=(Math.random()*0.3)+1.05;
		randomnumber14=Math.round(100*randomnumber14)/100;
        var inputBox15 = $(document.getElementById('txt_Radius5'));
        var randomnumber15=(Math.random()*0.1)+0.18;
		randomnumber15=Math.round(100*randomnumber15)/100;
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        inputBox13.val(randomnumber13);
        inputBox14.val(randomnumber14);
		inputBox15.val(randomnumber15);
        outputBox5.val("");
        outputBox5.css('background-color', '#c0c0c0');
        outputBox5.css('color', 'black');
        return false;
    });
	
});