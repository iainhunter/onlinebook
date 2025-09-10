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
        var inputBox1 = $(document.getElementById('txt_drop'));
        var inputBox2 = $(document.getElementById('txt_bounce'));
        var outputBox1 = $(document.getElementById('txt_Answer1'));
        var solvedBox1 = $(document.getElementById('txt_Solved1'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=4&q2=1",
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
        outputBox1.val(Math.round(100*Math.sqrt(inputBox2.val()/inputBox1.val()))/100);
        outputBox1.css('background-color', '#0F2D40');
        outputBox1.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem1").click(function () {
        var inputBox1 = $(document.getElementById('txt_drop'));
        var randomnumber1=Math.random()*1+2;
        randomnumber1 = Math.round(10*randomnumber1)/10;
        var inputBox2 = $(document.getElementById('txt_bounce'));
        var randomnumber2=Math.floor(Math.random()*1)+1;
		randomnumber2 = Math.round(10*randomnumber2)/10;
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
        var inputBox3 = $(document.getElementById('txt_Player1'));
        var inputBox4 = $(document.getElementById('txt_Vel1'));
        var inputBox5 = $(document.getElementById('txt_Player2'));
        var inputBox6 = $(document.getElementById('txt_Vel2'));
        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        var solvedBox2 = $(document.getElementById('txt_Solved2'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=4&q2=2",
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
        outputBox3.val(inputBox3.val()/2.2*inputBox4.val());
        outputBox3.val(Math.round(10*outputBox3.val())/10);
        outputBox4.val(inputBox5.val()/2.2*inputBox6.val());
        outputBox4.val(Math.round(10*outputBox4.val())/10);
        if (outputBox3.val()<outputBox4.val())
            {
                outputBox5.val("Yes");
            }
			else
			{
				outputBox5.val("No");
			}
  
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
        var inputBox3 = $(document.getElementById('txt_Player1'));
        var randomnumber3=Math.round(Math.random()*100+150);
        
        var inputBox4 = $(document.getElementById('txt_Vel1'));
        var randomnumber4=Math.random()*3+6;
        randomnumber4 = Math.round(10*randomnumber4)/10;

        var inputBox5 = $(document.getElementById('txt_Player2'));
        var randomnumber5=Math.round(Math.random()*100+150);
        
        var inputBox6 = $(document.getElementById('txt_Vel2'));
        var randomnumber6=Math.random()*3+6;
        randomnumber6 = Math.round(10*randomnumber6)/10;

        var outputBox3 = $(document.getElementById('txt_Answer3'));
        var outputBox4 = $(document.getElementById('txt_Answer4'));
        var outputBox5 = $(document.getElementById('txt_Answer5'));
        outputBox3.val("");
        outputBox4.val("");
        outputBox5.val("");
        inputBox3.val(randomnumber3);
        inputBox4.val(randomnumber4);
        inputBox5.val(randomnumber5);
        inputBox6.val(randomnumber6);
        outputBox3.css('background-color', '#c0c0c0');
        outputBox4.css('background-color', '#c0c0c0');
        outputBox5.css('background-color', '#c0c0c0');
        outputBox3.css('color', 'black');
        outputBox4.css('color', 'black');
        outputBox5.css('color', 'black');
        return false;
    });
	        //**************Problem 3*****************
    $("button#btn_Solve3").click(function () {
        var inputBox7 = $(document.getElementById('txt_Weight'));
        var inputBox8 = $(document.getElementById('txt_Force'));
        var inputBox9 = $(document.getElementById('txt_Time'));
        var inputBox10 = $(document.getElementById('txt_InitVel'));
        var outputBox6 = $(document.getElementById('txt_Answer6'));
        var outputBox7 = $(document.getElementById('txt_Answer7'));
        var solvedBox3 = $(document.getElementById('txt_Solved3'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=4&q2=3",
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
        outputBox6.val((((inputBox8.val() - inputBox7.val() * 4.45))*inputBox9.val())/(inputBox7.val()/2.2) - inputBox10.val());
        outputBox7.val((outputBox6.val()*outputBox6.val())/(2*9.8));
        outputBox6.val(Math.round(10*outputBox6.val())/10);
        outputBox7.val(Math.round(100*outputBox7.val())/100);

        outputBox6.css('background-color', '#0F2D40');
        outputBox7.css('background-color', '#0F2D40');
        outputBox6.css('color', 'white');
        outputBox7.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem3").click(function () {
        var inputBox7 = $(document.getElementById('txt_Weight'));
        var randomnumber7 = Math.round(Math.random()*30+130);
        
        var inputBox8 = $(document.getElementById('txt_Force'));
        var randomnumber8 = Math.random()*400+1100;
        randomnumber8 = Math.round(1*randomnumber8)/1;

        var inputBox9 = $(document.getElementById('txt_Time'));
        var randomnumber9 = Math.random()*0.2+0.2;
        randomnumber9 = Math.round(100*randomnumber9)/100;
		
        var inputBox10 = $(document.getElementById('txt_InitVel'));
        var randomnumber10 = Math.random()*0.5+0.9;
        randomnumber10 = Math.round(10*randomnumber10)/10;

        var outputBox6 = $(document.getElementById('txt_Answer6'));
        var outputBox7 = $(document.getElementById('txt_Answer7'));
        outputBox6.val("");
        outputBox7.val("");
        inputBox7.val(randomnumber7);
        inputBox8.val(randomnumber8);
        inputBox9.val(randomnumber9);
        inputBox10.val(randomnumber10);
        outputBox6.css('background-color', '#c0c0c0');
        outputBox7.css('background-color', '#c0c0c0');
        outputBox6.css('color', 'black');
        outputBox7.css('color', 'black');
        return false;
    });
	        //**************Problem 4*****************
    $("button#btn_Solve4").click(function () {
        var inputBox11 = $(document.getElementById('txt_u1'));
        var inputBox12 = $(document.getElementById('txt_u2'));
        var inputBox13 = $(document.getElementById('txt_v1'));
        var inputBox14 = $(document.getElementById('txt_v2'));
        var outputBox8 = $(document.getElementById('txt_Answer8'));
        var solvedBox4 = $(document.getElementById('txt_Solved4'));

        //NUMBER OF TIMES SOLVED
$.ajax({
    type: "GET",
    url: "http://18.220.164.19/onlinebook/php/checksolved.php?q1=4&q2=4",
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
        outputBox8.val((inputBox14.val()-inputBox13.val())/(-inputBox11.val()-inputBox12.val()));
        outputBox8.val(Math.round(100*outputBox8.val())/100);
        outputBox8.css('background-color', '#0F2D40');
        outputBox8.css('color', 'white');
        return false;
    });
	// NEW PROBLEM
    $("button#btn_NewProblem4").click(function () {
        var inputBox11 = $(document.getElementById('txt_u1'));
        var randomnumber11 = Math.round(Math.random()*20+30);
        
        var inputBox12 = $(document.getElementById('txt_u2'));
        var randomnumber12 = Math.random()*10+30;
        randomnumber12 = Math.round(1*randomnumber12)/1;

        var inputBox13 = $(document.getElementById('txt_v1'));
        var randomnumber13 = Math.random()*15+51;
        randomnumber13 = Math.round(1*randomnumber13)/1;
		
        var inputBox14 = $(document.getElementById('txt_v2'));
        var randomnumber14 = randomnumber12-2;
        randomnumber14 = Math.round(1*randomnumber14)/1;

        var outputBox8 = $(document.getElementById('txt_Answer8'));
        outputBox8.val("");
        inputBox11.val(randomnumber11);
        inputBox12.val(randomnumber12);
        inputBox13.val(randomnumber13);
        inputBox14.val(randomnumber14);
        outputBox8.css('background-color', '#c0c0c0');
        outputBox8.css('color', 'black');
        return false;
    });
});
