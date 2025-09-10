// JavaScript Document

var prob2answer = "";
var prob3answer = "";
var prob7answer = "";
var prob17answer = "";
var prob18answer = "";
var prob19answer = "";
var prob20answer = "";
var prob21answer = "";
var prob22answer = "";
var prob28answer = "";
var prob30answer = "";

function loadData() {
	
	//Problem 1
	var randNum1 = createRandom(30,50);
	var answer1 = randNum1;
	var answer2 = Math.round(randNum1);
	var answer3 = Math.round(randNum1*2.2);
	var answer4 = Math.round(randNum1*-9.8);
	document.getElementById("prob1-1").innerHTML = randNum1;
	document.getElementById("answer1-1").innerHTML = answer1;
	document.getElementById("answer1-2").innerHTML = answer2;
	document.getElementById("answer1-3").innerHTML = answer3;
	document.getElementById("answer1-4").innerHTML = answer4;
	
	//Problem 2
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob2-1").innerHTML = "vertical velocity graph of a high jumper during the airborne phase after takeoff from the ground"; prob2answer="b"}
	if (randNum1==2) {document.getElementById("prob2-1").innerHTML = "vertical velocity graph of a shot put while it is airborne"; prob2answer="b"}
	if (randNum1==3) {document.getElementById("prob2-1").innerHTML = "vertical acceleration graph of a gymnast during a dismount from a bar routine"; prob2answer="d"}
	
	//Problem 3
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob3-1").innerHTML = "kinetic energy"; prob3answer="a"}
	if (randNum1==2) {document.getElementById("prob3-1").innerHTML = "linear momentum"; prob3answer="b"}
	if (randNum1==3) {document.getElementById("prob3-1").innerHTML = "power"; prob3answer="c"}
	
	//Problem 4
	randNum1 = createRandom(200,100);
	var randNum2 = createRandom(3,4);
	randNum2 = randNum2/10;
	answer1 = randNum1;
	answer2 = Math.round(randNum1/2.2*randNum2);
	answer3 = Math.round(randNum1*randNum2);
	answer4 = Math.round(randNum1/randNum2);
	document.getElementById("prob4-1").innerHTML = randNum1;
	document.getElementById("prob4-2").innerHTML = randNum2;
	document.getElementById("answer4-1").innerHTML = answer1;
	document.getElementById("answer4-2").innerHTML = answer2;
	document.getElementById("answer4-3").innerHTML = answer3;
	document.getElementById("answer4-4").innerHTML = answer4;
	
	//Problem 5
	randNum1 = createRandom(50,150);
	randNum2 = createRandom(200,1000);
	var Newtons = randNum1*4.45;
	var BarbellWeight = randNum2 - Newtons;
	answer1 = Math.round(BarbellWeight/9.8);
	answer2 = Math.round(BarbellWeight/2.2);
	answer3 = Math.round(BarbellWeight/4.45);
	answer4 = Math.round(BarbellWeight*2.2);
	document.getElementById("prob5-1").innerHTML = randNum1;
	document.getElementById("prob5-2").innerHTML = randNum2;
	document.getElementById("answer5-1").innerHTML = answer1;
	document.getElementById("answer5-2").innerHTML = answer2;
	document.getElementById("answer5-3").innerHTML = answer3;
	document.getElementById("answer5-4").innerHTML = answer4;
	
	//Problem 6
	randNum1 = createRandom(3,10);
	randNum1 = randNum1/10;
	randNum2 = createRandom(0,2);
	var randNum3 = createRandom(29,30);
	var randNum4 = createRandom(4,6)
	randNum4 = randNum4/10;
	var distance = randNum1*1609;
	var fakedistance = randNum4*1609;
	var time = 120 + randNum3 ;
	answer1 = roundTo(fakedistance/time,10);
	answer2 = roundTo(distance/time,10);
	answer3 = roundTo((distance+200)/time,10);
	answer4 = roundTo((distance-200)/time,10);
	document.getElementById("prob6-1").innerHTML = randNum1;
	document.getElementById("prob6-2").innerHTML = randNum2;
	document.getElementById("prob6-3").innerHTML = randNum3;
	document.getElementById("prob6-4").innerHTML = randNum4;
	document.getElementById("answer6-1").innerHTML = answer1;
	document.getElementById("answer6-2").innerHTML = answer2;
	document.getElementById("answer6-3").innerHTML = answer3;
	document.getElementById("answer6-4").innerHTML = answer4;
	
	//Problem 7
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob7-1").innerHTML = "An ice skater maintaining body positioning while gliding around a curve is an example of:"; prob7answer="c"}
	if (randNum1==2) {document.getElementById("prob7-1").innerHTML = "A skier heading down a straight slope in a straight line is an example of:"; prob7answer="a"}
	if (randNum1==3) {document.getElementById("prob7-1").innerHTML = "A ski jumper maintaining orientation of his body while being accelerated down by gravity is an example of:"; prob7answer="b"}
	
	//Problem 8
	randNum1 = createRandom(20,10);
	randNum2 = createRandom(18,10);
	var vertVel = randNum2*Math.sin(randNum1/57.3);
	answer1 = roundTo(randNum2*randNum2/2/9.8,10);
	answer2 = roundTo((randNum2*randNum2/2/9.8+1.5),10);
	answer3 = roundTo(10*(vertVel*vertVel/2/9.8),10);
	answer4 = roundTo((vertVel*vertVel/2/9.8+1.5),10);
	document.getElementById("prob8-1").innerHTML = randNum1;
	document.getElementById("prob8-2").innerHTML = randNum2;
	document.getElementById("answer8-1").innerHTML = answer1;
	document.getElementById("answer8-2").innerHTML = answer2;
	document.getElementById("answer8-3").innerHTML = answer3;
	document.getElementById("answer8-4").innerHTML = answer4;
	
	//Problem 9
	randNum1 = createRandom(21,50);
	randNum2 = createRandom(30,50);
	var Vel = randNum2/10;
	answer1 = roundTo((1.2*(Vel * Math.cos(randNum1/57.3))),10);
	answer2 = roundTo((Vel * Math.sin(randNum1/57.3)),10);
	answer3 = roundTo((Vel * Math.cos(randNum1/57.3)),10);
	answer4 = roundTo(1.2*(Vel * Math.sin(randNum1/57.3)),10);
	document.getElementById("prob9-1").innerHTML = randNum1;
	document.getElementById("prob9-2").innerHTML = Vel;
	document.getElementById("answer9-1").innerHTML = answer1;
	document.getElementById("answer9-2").innerHTML = answer2;
	document.getElementById("answer9-3").innerHTML = answer3;
	document.getElementById("answer9-4").innerHTML = answer4;
	
	//Problem 10
	randNum1 = createRandom(10,10);
	randNum2 = createRandom(150,100);
	Vel = randNum2/10;
	vertVel = Vel * Math.sin(randNum1/57.3);
	var horzVel = Vel * Math.cos(randNum1/57.3);
	answer1 = roundTo((2*Vel/9.8),100);
	answer2 = roundTo((2*horzVel/9.8),100);
	answer3 = roundTo((2*vertVel/9.8),100);
	answer4 = roundTo(1.5*(2*vertVel/9.8),100);
	document.getElementById("prob10-1").innerHTML = randNum1;
	document.getElementById("prob10-2").innerHTML = Vel;
	document.getElementById("answer10-1").innerHTML = answer1;
	document.getElementById("answer10-2").innerHTML = answer2;
	document.getElementById("answer10-3").innerHTML = answer3;
	document.getElementById("answer10-4").innerHTML = answer4;
	
	//Problem 11
	randNum1 = createRandom(20,20);
	randNum2 = createRandom(1,15);
	vertVel = Vel * Math.sin(randNum1/57.3);
	horzVel = Vel * Math.cos(randNum1/57.3);
	answer1 = roundTo((2*Vel/9.8) * horzVel,10);
	answer2 = roundTo((2*vertVel/9.8) * horzVel,10);
	answer3 = roundTo((2*horzVel/9.8) * horzVel,10);
	answer4 = roundTo(1.5*(2*vertVel/9.8) * horzVel,10);
	document.getElementById("prob11-1").innerHTML = randNum1;
	document.getElementById("prob11-2").innerHTML = Vel;
	document.getElementById("answer11-1").innerHTML = answer1;
	document.getElementById("answer11-2").innerHTML = answer2;
	document.getElementById("answer11-3").innerHTML = answer3;
	document.getElementById("answer11-4").innerHTML = answer4;
	
	//Problem 12
	randNum1 = createRandom(20,20);
	randNum1 = randNum1 / 10;
	answer1 = roundTo((0.5*randNum1*randNum1 * 9.8),10);
	answer2 = roundTo((9.8/randNum1),10);
	answer3 = roundTo(0.9*(randNum1 * 9.8),10);
	answer4 =roundTo((9.8),10);
	document.getElementById("prob12-1").innerHTML = roundTo(randNum1,10);
	document.getElementById("answer12-1").innerHTML = answer1;
	document.getElementById("answer12-2").innerHTML = answer2;
	document.getElementById("answer12-3").innerHTML = answer3;
	document.getElementById("answer12-4").innerHTML = answer4;
	
	//Problem 13
	randNum1 = createRandom(20,20);
	randNum1 = randNum1 / 10;
	answer1 = roundTo(0,10);
	answer2 = roundTo(-9.8,10);
	answer3 = roundTo(0.9*(-9.8*randNum1),10);
	answer4 = roundTo((-9.8*randNum1),10);
	document.getElementById("prob13-1").innerHTML = roundTo(randNum1,10);
	document.getElementById("answer13-1").innerHTML = answer1;
	document.getElementById("answer13-2").innerHTML = answer2;
	document.getElementById("answer13-3").innerHTML = answer3;
	document.getElementById("answer13-4").innerHTML = answer4;
	
	//Problem 14
	randNum1 = createRandom(13,8);
	randNum1 = randNum1 / 10;
	randNum2 = createRandom(12,43);
	randNum2 = randNum2 / 10;
	var swimtime = 500/randNum1;
	var runtime = 5000/randNum2;
	var avgspeed = 5500/(swimtime+runtime);
	answer1 = roundTo((randNum1+randNum2)/2,100);
	answer2 = roundTo(randNum1*1.1,100);
	answer3 = roundTo(avgspeed,100);
	answer4 = roundTo(randNum2*0.9,100);
	document.getElementById("prob14-1").innerHTML = roundTo(randNum1,10);
	document.getElementById("prob14-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("answer14-1").innerHTML = answer1;
	document.getElementById("answer14-2").innerHTML = answer2;
	document.getElementById("answer14-3").innerHTML = answer3;
	document.getElementById("answer14-4").innerHTML = answer4;
	
	//Problem 15
	randNum1 = createRandom(20,111);
	randNum1 = randNum1 / 100;
	randNum2 = createRandom(30,100);
	randNum2 = randNum2 / 10;
	randNum3 = createRandom(8,35);
	vertVel = Math.sin(randNum3/57.3)*randNum2;
	answer1 = roundTo(1.2*((-vertVel-Math.sqrt(vertVel*vertVel+2*9.8*randNum1))/(-9.8)),100);
	answer2 = roundTo(((-vertVel-Math.sqrt(vertVel*vertVel+2*9.8*randNum1))/(-9.8)),100);
	answer3 = roundTo(0.8*(2*vertVel/9.8),100);
	answer4 = roundTo(2*vertVel/9.8,100);
	document.getElementById("prob15-1").innerHTML = roundTo(randNum1,100);
	document.getElementById("prob15-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("prob15-3").innerHTML = randNum3;
	document.getElementById("answer15-1").innerHTML = answer1;
	document.getElementById("answer15-2").innerHTML = answer2;
	document.getElementById("answer15-3").innerHTML = answer3;
	document.getElementById("answer15-4").innerHTML = answer4;
	
	//Problem 16
	randNum1 = createRandom(5,5);
	randNum2 = createRandom(30,10);
	randNum2 = randNum2/10;
	answer1 = roundTo(randNum1,10);
	answer2 = roundTo(randNum2,10);
	answer3 = roundTo(0,10);
	answer4 = roundTo(randNum1-randNum2,10);
	document.getElementById("prob16-1").innerHTML = roundTo(randNum1,10);
	document.getElementById("prob16-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("answer16-1").innerHTML = answer1;
	document.getElementById("answer16-2").innerHTML = answer2;
	document.getElementById("answer16-3").innerHTML = answer3;
	document.getElementById("answer16-4").innerHTML = answer4;
	
	//Problem 17
	randNum1 = createRandom(4,1);
	if (randNum1==1) {
		document.getElementById("answer17-1").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		document.getElementById("answer17-2").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		document.getElementById("answer17-3").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		document.getElementById("answer17-4").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		prob17answer="a"
	}
	if (randNum1==2) {
		
		document.getElementById("answer17-1").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		document.getElementById("answer17-2").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		document.getElementById("answer17-3").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		document.getElementById("answer17-4").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		prob17answer="b"
	}
	if (randNum1==3) {
		document.getElementById("answer17-1").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		document.getElementById("answer17-2").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		document.getElementById("answer17-3").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		document.getElementById("answer17-4").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		prob17answer="c"
	}
	if (randNum1==4) {
		document.getElementById("answer17-1").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		document.getElementById("answer17-2").innerHTML = "Vertical velocity will equal -9.8 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		document.getElementById("answer17-3").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be 0 m/s<sup>2</sup>"; 
		document.getElementById("answer17-4").innerHTML = "Vertical velocity will equal 0 m/s and vertical acceleration will be -9.8 m/s<sup>2</sup>"; 
		prob17answer="d"	
	}
	
	//Problem 18
	randNum1 = createRandom(4,1);
	if (randNum1==1) {
		document.getElementById("answer18-1").innerHTML = "Kinematics"; 
		document.getElementById("answer18-2").innerHTML = "Kinetics"; 
		document.getElementById("answer18-3").innerHTML = "Biomechanics"; 
		document.getElementById("answer18-4").innerHTML = "Acceleration"; 
		prob18answer="a"
	}
	if (randNum1==2) {
		document.getElementById("answer18-1").innerHTML = "Biomechanics"; 
		document.getElementById("answer18-2").innerHTML = "Kinematics"; 
		document.getElementById("answer18-3").innerHTML = "Acceleration"; 
		document.getElementById("answer18-4").innerHTML = "Kinetics"; 
		prob18answer="b"
	}
	if (randNum1==3) {
		
		document.getElementById("answer18-1").innerHTML = "Biomechanics"; 
		document.getElementById("answer18-2").innerHTML = "Acceleration"; 
		document.getElementById("answer18-3").innerHTML = "Kinematics"; 
		document.getElementById("answer18-4").innerHTML = "Kinetics"; 
		prob18answer="c"
	}
	if (randNum1==4) {
		document.getElementById("answer18-1").innerHTML = "Kinetics"; 
		document.getElementById("answer18-2").innerHTML = "Biomechanics"; 
		document.getElementById("answer18-3").innerHTML = "Acceleration"; 
		document.getElementById("answer18-4").innerHTML = "Kinematics"; 
		prob18answer="d"	
	}
	
	//Problem 19
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob19-1").innerHTML = "for every action, there is always an equal and opposite reaction"; prob19answer="c"}
	if (randNum1==2) {document.getElementById("prob19-1").innerHTML = "an object in motion will stay in motion"; prob19answer="a"}
	if (randNum1==3) {document.getElementById("prob19-1").innerHTML = "an object's change of motion is proportional to the force impressed"; prob19answer="b"}
	
	//Problem 20
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob20-1").innerHTML = "Can a body be moving if no external forces are acting upon it?"; prob20answer="a"}
	if (randNum1==2) {document.getElementById("prob20-1").innerHTML = "Can a body change its direction of motion if no external forces are acting upon it?"; prob20answer="b"}
	if (randNum1==3) {document.getElementById("prob20-1").innerHTML = "Can a body be moving with constant velocity if external forces are acting upon it?"; prob20answer="a"}
	
	//Problem 21
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob21-1").innerHTML = "Ignoring the effect of air resistance, throughout the flight of a gymnastics vault, "; prob21answer="a"}
	if (randNum1==2) {document.getElementById("prob21-1").innerHTML = "Ignoring the effect of air resistance, throughout the flight of a dive, "; prob21answer="a"}
	if (randNum1==3) {document.getElementById("prob21-1").innerHTML = "While someone is pushing off the ground in a vertical jump (still in contact with the ground), "; prob21answer="b"}
	
	//Problem 22
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob22-1").innerHTML = "Ignoring the effect of air resistance, throughout the flight of a gymnastics vault, "; prob22answer="b"}
	if (randNum1==2) {document.getElementById("prob22-1").innerHTML = "Ignoring the effect of air resistance, throughout the flight of a dive, "; prob22answer="b"}
	if (randNum1==3) {document.getElementById("prob22-1").innerHTML = "While someone is pushing off the ground in a vertical jump (still in contact with the ground), "; prob22answer="b"}
		
	//Problem 23
	randNum1 = 0.145;
	randNum2 = createRandom(16,80);
	randNum3 = createRandom(2000,17000);
	randNum4 = 0.0007;
	var changeVel = randNum3 * randNum4 / randNum1;
	answer1 = Math.round(changeVel*3600/1609);
	answer2 = Math.round(changeVel*3600/1609 - randNum2);
	answer3 = Math.round(changeVel);
	answer4 = Math.round(changeVel*1.5-randNum2);
	document.getElementById("prob23-1").innerHTML = randNum1;
	document.getElementById("prob23-2").innerHTML = randNum2;
	document.getElementById("prob23-3").innerHTML = randNum3;
	document.getElementById("prob23-4").innerHTML = randNum4;
	document.getElementById("answer23-1").innerHTML = answer1;
	document.getElementById("answer23-2").innerHTML = answer2;
	document.getElementById("answer23-3").innerHTML = answer3;
	document.getElementById("answer23-4").innerHTML = answer4;
	
	//Problem 24
	randNum1 = createRandom(11,20);			//Slope
	randNum2 = createRandom(15,70);  		//Mass
	randNum3 = createRandom(41,40);			//Friction
	randNum4 = createRandom(41,40);			//Air Resistance
	var forceslope = randNum2 * 9.8 * Math.sin(randNum1/57.3);
	var fakeforce = randNum2 * 9.8 * Math.cos(randNum1/57.3);
	answer1 = Math.round(0.8*forceslope - randNum3 - randNum4);
	answer2 = Math.round(fakeforce - randNum3 - randNum4);
	answer3 = Math.round(forceslope);
	answer4 = Math.round(forceslope - randNum3 - randNum4);
	answer1 = roundTo(answer1/randNum2,100);
	answer2 = roundTo(answer2/randNum2,100);
	answer3 = roundTo(answer3/randNum2,100);
	answer4 = roundTo(answer4/randNum2,100);
	document.getElementById("prob24-1").innerHTML = randNum1;
	document.getElementById("prob24-2").innerHTML = randNum2;
	document.getElementById("prob24-3").innerHTML = randNum3;
	document.getElementById("prob24-4").innerHTML = randNum4;
	document.getElementById("answer24-1").innerHTML = answer1;
	document.getElementById("answer24-2").innerHTML = answer2;
	document.getElementById("answer24-3").innerHTML = answer3;
	document.getElementById("answer24-4").innerHTML = answer4;
	
	//Problem 25
	randNum1 = createRandom(13,55);			//Mass
	randNum2 = createRandom(6,15);  		//Velocity
	randNum2 = randNum2/10;
	randNum3 = createRandom(11,25);			//Height
	randNum3 = randNum3/10;
	randNum4 = createRandom(31,50);			//Stretch
	randNum4 = randNum4/10;
	var randNum5 = createRandom(50,120);	//Stiffness
	randNum5 = randNum5/10;
	var kineticenergy = 0.5 * randNum1 * randNum2 * randNum2;
	var strainenergy = 0.5 * randNum5 * 1000 * randNum4/100 * randNum4/100;
	var fakestrain = 0.5 * randNum5 * randNum4/100 * randNum4/100;
	var fakestrain2 = 0.5 * randNum5 * randNum4 * randNum4;
	var gravenergy = randNum1 * 9.8 * randNum3;
	answer1 = Math.round(kineticenergy+strainenergy+gravenergy);
	answer2 = Math.round(kineticenergy+fakestrain+gravenergy);
	answer3 = Math.round(kineticenergy+fakestrain2+gravenergy);
	answer4 = Math.round(kineticenergy+gravenergy);
	document.getElementById("prob25-1").innerHTML = randNum1;
	document.getElementById("prob25-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("prob25-3").innerHTML = roundTo(randNum3,10);
	document.getElementById("prob25-4").innerHTML = roundTo(randNum4,10);
	document.getElementById("prob25-5").innerHTML = roundTo(randNum5,10);
	document.getElementById("answer25-1").innerHTML = answer1;
	document.getElementById("answer25-2").innerHTML = answer2;
	document.getElementById("answer25-3").innerHTML = answer3;
	document.getElementById("answer25-4").innerHTML = answer4;
	
	//Problem 26
	randNum1 = createRandom(20,70);			//Mass
	randNum2 = createRandom(11,90);  		//Velocity
	randNum2 = randNum2/10;
	randNum3 = createRandom(4,10);			//Height
	randNum3 = randNum3/10;
	answer1 = roundTo((randNum2*randNum2/19.6 - randNum3),10);
	answer2 = roundTo((randNum2*randNum2/19.6),10);
	answer3 = roundTo((randNum2*randNum2/19.6 + randNum3),10);
	answer4 = roundTo((randNum2*randNum2/19.6 + randNum3 + 0.5),10);
	document.getElementById("prob26-1").innerHTML = randNum1;
	document.getElementById("prob26-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("prob26-3").innerHTML = roundTo(randNum3,10);
	document.getElementById("answer26-1").innerHTML = answer1;
	document.getElementById("answer26-2").innerHTML = answer2;
	document.getElementById("answer26-3").innerHTML = answer3;
	document.getElementById("answer26-4").innerHTML = answer4;
	
	//Problem 27
	randNum1 = createRandom(21,150);  		//vBall
	randNum2 = createRandom(10,113);		//uClub
	randNum3 = randNum2-3;					//vClub
	answer1 = roundTo((randNum3 - randNum2*0.25)/(randNum1-0),100);
	answer2 = roundTo((randNum2*0.1 - randNum3)/(0-randNum1),100);
	answer3 = roundTo((randNum3 - randNum1)/(0-randNum2),100);
	answer4 = roundTo((0-randNum2)/(randNum3 - randNum1),100);
	document.getElementById("prob27-1").innerHTML = randNum1;
	document.getElementById("prob27-2").innerHTML = randNum2;
	document.getElementById("prob27-3").innerHTML = randNum3;
	document.getElementById("answer27-1").innerHTML = answer1;
	document.getElementById("answer27-2").innerHTML = answer2;
	document.getElementById("answer27-3").innerHTML = answer3;
	document.getElementById("answer27-4").innerHTML = answer4;
	
	//Problem 28
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob28-1").innerHTML = "A pitcher pitches a ball. Which answer best describes the work done to the ball by the pitcher?"; prob28answer="a"}
	if (randNum1==2) {document.getElementById("prob28-1").innerHTML = "A pole vaulter lands on a pad. Which answer best describes the work done by the pad to the person?"; prob28answer="b"}
	if (randNum1==3) {document.getElementById("prob28-1").innerHTML = "A catcher catches a ball in a glove. Which answer best describes the work done by the ball to the glove?"; prob28answer="a"}
	
	//Problem 29
	randNum1 = createRandom(51,150);		//Force
	randNum2 = createRandom(5,18);  		//Displacement
	randNum2 = randNum2/10;
	randNum3 = createRandom(5,8);			//Time
	randNum3 = randNum3/100;
	answer1 = roundTo(randNum1*randNum2/randNum3,10);
	answer2 = roundTo(randNum1*randNum2*randNum3,10);
	answer3 = roundTo(randNum1/randNum2*randNum3,10);
	answer4 = roundTo(randNum1/randNum2/randNum3,10);
	document.getElementById("prob29-1").innerHTML = randNum1;
	document.getElementById("prob29-2").innerHTML = randNum2;
	document.getElementById("prob29-3").innerHTML = randNum3;
	document.getElementById("answer29-1").innerHTML = answer1;
	document.getElementById("answer29-2").innerHTML = answer2;
	document.getElementById("answer29-3").innerHTML = answer3;
	document.getElementById("answer29-4").innerHTML = answer4;	
	
	//Problem 30
	randNum1 = createRandom(50,680);		//Eli Herring
	randNum2 = createRandom(40,1200); 		//Usain Bolt
	randNum3 = createRandom(100,900); 		//Eliud Kipchoge
	randNum1 = randNum1/100;
	randNum2 = randNum2/100;
	randNum3 = randNum3/100;
	answer1 = roundTo(randNum1*152.27,10);
	answer2 = roundTo(randNum2*94.09,10);
	answer3 = roundTo(randNum3*94,10);
	document.getElementById("answer30-1").innerHTML = "Eli Herring (335 lb) running " + roundTo(randNum1,100) + " m/s";
	document.getElementById("answer30-2").innerHTML = "Usain Bolt (207 lb) running " + roundTo(randNum2,100) + " m/s";
	document.getElementById("answer30-3").innerHTML = "Eliud Kipchoge (126 lb) running " + roundTo(randNum3,100) + " m/s";	
	var values = [answer1, answer2, answer3];
	console.log(answer1 + " " + answer2 + " " + answer3);
	var maxIndex = 0;
	for (var i=1; i <values.length; i++) {
		if (values[maxIndex] < values[i]) {
			maxIndex = i;
		}
	}
	if (maxIndex == 1) {prob30answer = "a";}
	if (maxIndex == 2) {prob30answer = "b";}
	if (maxIndex == 3) {prob30answer = "c";}
	console.log(maxIndex);
	
	//Problem 31
	randNum1 = createRandom(51,200);		//Sled weight
	randNum1 = Math.round(100*randNum1)/100;
	randNum2 = createRandom(11,35);  		//Static Coef
	randNum2 = Math.round(100*randNum2/100)/100;
	randNum3 = randNum2-0.05				//Dynamic Coef
	randNum3 = Math.round(100*randNum3)/100;
	answer1 = Math.round((randNum1*4.45)*randNum2);
	answer2 = Math.round((randNum1*4.45)*randNum3);
	answer3 = Math.round((randNum1)*randNum2);
	answer4 = Math.round((randNum1)*randNum3);
	document.getElementById("prob31-1").innerHTML = randNum1;
	document.getElementById("prob31-2").innerHTML = randNum2;
	document.getElementById("prob31-3").innerHTML = randNum3;
	document.getElementById("answer31-1").innerHTML = answer1;
	document.getElementById("answer31-2").innerHTML = answer2;
	document.getElementById("answer31-3").innerHTML = answer3;
	document.getElementById("answer31-4").innerHTML = answer4;	
	
	//Problem 32
	randNum1 = createRandom(51,120);		//Weight
	randNum1 = Math.round(100*randNum1)/100;
	randNum2 = Math.round(randNum1*4.45*2);	//Force
	randNum2 = Math.round(randNum2);
	randNum3 = createRandom(11,33);			//Time
	randNum3 = Math.round(randNum3)/100;
	randNum4 = createRandom(5,10)/10		//Init Vel
	randNum4 = Math.round(10*randNum4)/10;
	randNum5 = createRandom(3,10)/10		//Init Height
	randNum5 = Math.round(10*randNum5)/10;
	var mass = randNum1 / 2.2;
	var weight = randNum1 * 4.45;
	var resultant = randNum2 - weight;
	var velChange = resultant*randNum3/mass;
	var finalVel = velChange - randNum4;
	var maxHeight = finalVel*finalVel/2/9.8;
	var fakeVelChange = randNum2*randNum3/mass;
	var fakefinalvel = fakeVelChange - randNum4;
	var fakeMaxHeight = fakefinalvel*fakefinalvel/2/9.8;
	answer1 = roundTo(fakeMaxHeight,100);
	answer2 = roundTo((fakeMaxHeight + randNum5),100);
	answer3 = roundTo(maxHeight,100);
	answer4 = roundTo((maxHeight + randNum5),100);
	document.getElementById("prob32-1").innerHTML = randNum1;
	document.getElementById("prob32-2").innerHTML = randNum2;
	document.getElementById("prob32-3").innerHTML = roundTo(randNum3,100);
	document.getElementById("prob32-4").innerHTML = roundTo(randNum4,10);
	document.getElementById("prob32-5").innerHTML = roundTo(randNum5,10);
	document.getElementById("answer32-1").innerHTML = answer1;
	document.getElementById("answer32-2").innerHTML = answer2;
	document.getElementById("answer32-3").innerHTML = answer3;
	document.getElementById("answer32-4").innerHTML = answer4;	
	
	//Problem 33
	randNum1 = createRandom(25,55);			//Mass
	randNum2 = createRandom(21,30);  		//Air res
	randNum3 = createRandom(90,100);  		//A-P Force
	randNum4 = createRandom(501,1000);  	//Vert Force
	var wind = Math.round(randNum2/8);
	weight = randNum1*9.8;
	var vertForce = randNum4 - weight;
	var horzForce = -randNum3 - randNum2;
	var fakeHorzForce = randNum3 - randNum2;
	answer1 = Math.round(Math.sqrt(randNum4*randNum4+horzForce*horzForce));
	answer2 = Math.round(Math.sqrt(randNum4*randNum4+horzForce*fakeHorzForce));
	answer3 = Math.round(Math.sqrt(vertForce*vertForce+horzForce*horzForce));
	answer4 = Math.round(Math.sqrt(vertForce*vertForce+horzForce*fakeHorzForce));
	document.getElementById("prob33-1").innerHTML = randNum1;
	document.getElementById("prob33-2").innerHTML = wind;
	document.getElementById("prob33-3").innerHTML = randNum2;
	document.getElementById("prob33-4").innerHTML = randNum3;
	document.getElementById("prob33-5").innerHTML = randNum4;
	document.getElementById("answer33-1").innerHTML = answer1;
	document.getElementById("answer33-2").innerHTML = answer2;
	document.getElementById("answer33-3").innerHTML = answer3;
	document.getElementById("answer33-4").innerHTML = answer4;	
	
	//Problem 34
	randNum1 = createRandom(121,600);		//Weight
	randNum2 = createRandom(15,10);  		//Init Vel
	randNum2 = Math.round(randNum2)/10;
	randNum3 = randNum2+1;					//Final Vel
	randNum3 = Math.round(10*randNum3)/10;
	mass = randNum1 / 9.8;
	answer1 = Math.round(0.5*mass*randNum3*randNum3 - 0.5*mass*randNum2*randNum2);
	answer2 = Math.round(0.5*mass*randNum2*randNum2);
	answer3 = Math.round(0.5*mass*randNum3*randNum3);
	answer4 = Math.round(-0.5*mass*randNum3*randNum3 + 0.5*mass*randNum2*randNum2);
	document.getElementById("prob34-1").innerHTML = randNum1;
	document.getElementById("prob34-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("prob34-3").innerHTML = roundTo(randNum3,10);
	document.getElementById("answer34-1").innerHTML = answer1;
	document.getElementById("answer34-2").innerHTML = answer2;
	document.getElementById("answer34-3").innerHTML = answer3;
	document.getElementById("answer34-4").innerHTML = answer4;		
	
	
	answerKey();
}

function answerKey() {
	var key = "";
	key = key + "<b>1.</b> d<br>";
	key = key + "<b>2.</b> " + prob2answer + "<br>";
	key = key + "<b>3.</b> " + prob3answer + "<br>";
	key = key + "<b>4.</b> d<br>";
	key = key + "<b>5.</b> a<br>";
	key = key + "<b>6.</b> b<br>";
	key = key + "<b>7.</b> " + prob7answer + "<br>";
	key = key + "<b>8.</b> d<br>";
	key = key + "<b>9.</b> c<br>";
	key = key + "<b>10.</b> c<br>";
	key = key + "<b>11.</b> b<br>";
	key = key + "<b>12.</b> a<br>";
	key = key + "<b>13.</b> d<br>";
	key = key + "<b>14.</b> c<br>";
	key = key + "<b>15.</b> b<br>";
	key = key + "<b>16.</b> a<br>";
	key = key + "<b>17.</b> " + prob17answer + "<br>";
	key = key + "<b>18.</b> " + prob18answer + "<br>";
	key = key + "<b>19.</b> " + prob19answer + "<br>";
	key = key + "<b>20.</b> " + prob20answer + "<br>";
	key = key + "<b>21.</b> " + prob21answer + "<br>";
	key = key + "<b>22.</b> " + prob22answer + "<br>";
	key = key + "<b>23.</b> b<br>";
	key = key + "<b>24.</b> d<br>";
	key = key + "<b>25.</b> a<br>";
	key = key + "<b>26.</b> c<br>";
	key = key + "<b>27.</b> c<br>";
	key = key + "<b>28.</b> " + prob28answer + "<br>";
	key = key + "<b>29.</b> a<br>";
	key = key + "<b>30.</b> " + prob30answer + "<br>";
	key = key + "<b>31.</b> a<br>";
	key = key + "<b>32.</b> d<br>";
	key = key + "<b>33.</b> c<br>";
	key = key + "<b>34.</b> a<br>";
	
	
	document.getElementById("answerkey").innerHTML = key;
	
}
	function roundTo(value, place) {
		var finalNum = Math.round(place*value)/place;
		var roundPlace = 1;
		if (place == 1000) {roundPlace = 3;}
		if (place == 100) {roundPlace = 2;}
		if (place == 10) {roundPlace = 1;}
		finalNum = Number.parseFloat(finalNum).toFixed(roundPlace);
		return finalNum;
	}

function createRandom(range,lower) {
	return Math.floor(Math.random() * range) + lower;
}