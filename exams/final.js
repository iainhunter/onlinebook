// JavaScript Document

var prob3answer = "";
var prob4answer = "";
var prob5answer = "";
var prob7answer = "";
var prob11answer = "";
var prob12answer = "";
var prob13answer = "";
var prob17answer = "";
var prob18answer = "";
var prob19answer = "";
var prob21answer = "";
var prob22answer = "";
var prob23answer = "";
var prob24answer = "";
var prob25answer = "";
var prob26answer = "";
var prob28answer = "";
var prob29answer = "";
var prob30answer = "";
var prob33answer = "";
var prob34answer = "";
var prob35answer = "";
var prob36answer = "";
var prob37answer = "";
var prob38answer = "";
var prob39answer = "";
var prob40answer = "";
var prob41answer = "";

function loadData() {
	
	//Problem 1
	var randNum1 = createRandom(16,60);
	var randNum2 = Math.round(randNum1*9.8*0.9);
	var answer1 = randNum1;
	var answer2 = Math.round(randNum2);
	var answer3 = Math.round(randNum1*9.8);
	var answer4 = Math.round(randNum1*0.9);

	document.getElementById("prob1-1").innerHTML = randNum1;
	document.getElementById("prob1-2").innerHTML = randNum2;
	document.getElementById("answer1-1").innerHTML = answer1;
	document.getElementById("answer1-2").innerHTML = answer2;
	document.getElementById("answer1-3").innerHTML = answer3;
	document.getElementById("answer1-4").innerHTML = answer4;
	
	//Problem 2
	randNum1 = createRandom(16,20);
	randNum2 = createRandom(21,70);
	var randNum3 = createRandom(20,70)/100;
	var randNum4 = createRandom(4,10)/10;
	var randNum5 = createRandom(30,80)/100;
	answer1 = roundTo(Math.sqrt(randNum2*9.8*Math.cos(randNum1/57.3)/(randNum3*randNum4*randNum5)),10);
	answer2 = roundTo(Math.sqrt(randNum2*9.8*Math.sin(randNum1/57.3)),10);
	answer3 = roundTo(Math.sqrt(randNum2*5*Math.sin(randNum1/57.3)/(randNum3*randNum4*randNum5)),10);
	answer4 = roundTo(Math.sqrt(2*randNum2*9.8*Math.sin(randNum1/57.3)/(randNum3*randNum4*randNum5)),10);
	document.getElementById("prob2-1").innerHTML = randNum1;
	document.getElementById("prob2-2").innerHTML = randNum2;
	document.getElementById("prob2-3").innerHTML = roundTo(randNum3,100);
	document.getElementById("prob2-4").innerHTML = roundTo(randNum4,10);
	document.getElementById("prob2-5").innerHTML = roundTo(randNum5,100);
	document.getElementById("answer2-1").innerHTML = answer1;
	document.getElementById("answer2-2").innerHTML = answer2;
	document.getElementById("answer2-3").innerHTML = answer3;
	document.getElementById("answer2-4").innerHTML = answer4;
	
	//Problem 3
	randNum1 = createRandom(2,1);
	if (randNum1==1) {document.getElementById("prob3-1").innerHTML = "greatest"; prob3answer="a"}
	if (randNum1==2) {document.getElementById("prob3-1").innerHTML = "smallest"; prob3answer="c"}
	
	//Problem 4
	randNum1 = createRandom(4,1);
	if (randNum1==1) {document.getElementById("prob4-1").innerHTML = "plastic region"; prob4answer="d"}
	if (randNum1==2) {document.getElementById("prob4-1").innerHTML = "elastic region"; prob4answer="c"}
	if (randNum1==3) {document.getElementById("prob4-1").innerHTML = "yield point"; prob4answer="a"}
	if (randNum1==4) {document.getElementById("prob4-1").innerHTML = "failure point"; prob4answer="b"}
	
	//Problem 5
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob5-1").innerHTML = "Switching from a traditional swim suit to a sharkskin suit (the full body ones that are commonly used in the Olympics in recent years) "; prob5answer="a"}
	if (randNum1==2) {document.getElementById("prob5-1").innerHTML = "Tapering the back of a helmet in cycling"; prob5answer="a"}
	if (randNum1==3) {document.getElementById("prob5-1").innerHTML = "Cycling at a high elevation compared with a low elevation"; prob5answer="b"}
	
	//Problem 6
	randNum1 = createRandom(200,700);
	randNum2 = createRandom(3,7);
	randNum2 = randNum2/10;
	var radians = randNum1/57.3;
	answer1 = roundTo(radians*radians,10);
	answer2 = roundTo(radians*randNum2,10);
	answer3 = roundTo(randNum1*randNum2,10);
	answer4 = roundTo(radians*radians*randNum2,10);
	document.getElementById("prob6-1").innerHTML = randNum1;
	document.getElementById("prob6-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("answer6-1").innerHTML = answer1;
	document.getElementById("answer6-2").innerHTML = answer2;
	document.getElementById("answer6-3").innerHTML = answer3;
	document.getElementById("answer6-4").innerHTML = answer4;
	
	//Problem 7
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob7-1").innerHTML = "While in the air, a gymnast goes into a tuck. Which of the following variables will <b>not</b> change while moving into the tucked position (ignore the effect of air resistance)?"; prob7answer="b"}
	if (randNum1==2) {document.getElementById("prob7-1").innerHTML = "During a dismount from a bar routine, a gymnast goes into a tuck. Which of the following variables will <b>not</b> change while moving into the tucked position(ignore the effect of air resistance)?"; prob7answer="b"}
	if (randNum1==3) {document.getElementById("prob7-1").innerHTML = "While on level ground, a cyclist pushes harder on a bicycle pedal.  Which of the following variables will <b>not</b> change to the crank (circle with cogs that pulls on the chain)?"; prob7answer="c"}
	
	//Problem 8
	randNum1 = createRandom(20,30);
	randNum2 = createRandom(30,130);
	randNum1 = randNum1/10;
	randNum2 = randNum2/10;
	answer1 = roundTo(0,100);
	answer2 = roundTo(randNum1/randNum2,100);
	answer3 = roundTo(randNum2/randNum1,100);
	answer4 = roundTo(1,100);
	document.getElementById("prob8-1").innerHTML = roundTo(randNum1,10);
	document.getElementById("prob8-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("answer8-1").innerHTML = answer1;
	document.getElementById("answer8-2").innerHTML = answer2;
	document.getElementById("answer8-3").innerHTML = answer3;
	document.getElementById("answer8-4").innerHTML = answer4;
	
	//Problem 9
	randNum1 = createRandom(5,25);
	randNum1 = randNum1/10;
	randNum2 = createRandom(5,30);
	randNum2 = randNum2/10;
	randNum3 = randNum1+0.2;
	randNum4 = randNum2-0.2;
	randNum5 = randNum1+0.1;
	var randNum6 = randNum2-0.3;
	var answer1a = roundTo((randNum1*9.6+randNum3*2.9+randNum5*0.9)/(9.6+2.9+0.9),100);
	var answer2a = roundTo(1.03*(randNum1*9.6+randNum3*2.9+randNum5*0.9)/(9.6+2.9+0.9),100);
	var answer1b = roundTo((randNum2*9.6+randNum2*2.9+randNum6*0.9)/(9.6+2.9+0.9),100);
	var answer2b = roundTo(1.03*(randNum2*9.6+randNum2*2.9+randNum6*0.9)/(9.6+2.9+0.9),100);
	document.getElementById("prob9-1").innerHTML = roundTo(randNum1,10);
	document.getElementById("prob9-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("prob9-3").innerHTML = roundTo(randNum3,10);
	document.getElementById("prob9-4").innerHTML = roundTo(randNum4,10);
	document.getElementById("prob9-5").innerHTML = roundTo(randNum5,10);
	document.getElementById("prob9-6").innerHTML = roundTo(randNum6,10);
	document.getElementById("answer9-1").innerHTML = "(" + answer1a + ", " + answer1b + ")";
	document.getElementById("answer9-2").innerHTML = "(" + answer1a + ", " + answer2b + ")";
	document.getElementById("answer9-3").innerHTML = "(" + answer2a + ", " + answer1b + ")";
	document.getElementById("answer9-4").innerHTML = "(" + answer2a + ", " + answer2b + ")";
	
	//Problem 10
	randNum1 = createRandom(10,10);
	randNum2 = createRandom(10,40);
	randNum3 = randNum1+15;
	randNum4 = randNum2+15;
	randNum1 = randNum1/10;
	randNum2 = randNum2/10;
	randNum3 = randNum3/10;
	randNum4 = randNum4/10;
	answer1 = roundTo(1.2*randNum3+0.434*(randNum1-randNum3),100);
	answer2 = roundTo(randNum1+0.434*(randNum3-randNum1),100);
	answer3 = roundTo(1.2*randNum1+0.434*(randNum1-randNum3),100);
	answer4 = roundTo(randNum3+0.434*(randNum1-randNum3),100);
	document.getElementById("prob10-1").innerHTML = roundTo(randNum1,10);
	document.getElementById("prob10-2").innerHTML = roundTo(randNum2,10);
	document.getElementById("prob10-3").innerHTML = roundTo(randNum3,10);
	document.getElementById("prob10-4").innerHTML = roundTo(randNum4,10);
	document.getElementById("answer10-1").innerHTML = answer1;
	document.getElementById("answer10-2").innerHTML = answer2;
	document.getElementById("answer10-3").innerHTML = answer3;
	document.getElementById("answer10-4").innerHTML = answer4;
	
	//Problem 11
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob11-1").innerHTML = "hips and shoulders during jumping jacks?"; prob11answer="d"}
	if (randNum1==2) {document.getElementById("prob11-1").innerHTML = "body during a backflip?"; prob11answer="a"}
	if (randNum1==3) {document.getElementById("prob11-1").innerHTML = "body during a spin in ice skating?"; prob11answer="c"}
	
	//Problem 12
	randNum1 = createRandom(3,1);
	if (randNum1==1) {
		document.getElementById("prob12-1").innerHTML = "While airborne with the body in an upright position, if the arms are raised above the head, what happens to feet relative to the center of mass?"; 
		prob12answer="a"; 
		document.getElementById("answer12-1").innerHTML = "They are lowered";
		document.getElementById("answer12-2").innerHTML = "They are also raised";
		document.getElementById("answer12-3").innerHTML = "They continue on their path";
	}
	if (randNum1==2) {
		document.getElementById("prob12-1").innerHTML = "While airborne with the body in an upright position, if the arms and legs are raised, what happens to the center of mass relative to the ground?"; prob12answer="c";
		document.getElementById("answer12-1").innerHTML = "It is lowered";
		document.getElementById("answer12-2").innerHTML = "It is also raised";
		document.getElementById("answer12-3").innerHTML = "It continues on its path";
	}
	if (randNum1==3) {
		document.getElementById("prob12-1").innerHTML = "While airborne with the body in an upright position, if the arms are raised above the head, what happens to the center of mass relative to the ground?";
		prob12answer="c";
		document.getElementById("answer12-1").innerHTML = "It is lowered";
		document.getElementById("answer12-2").innerHTML = "It is also raised";
		document.getElementById("answer12-3").innerHTML = "It continues on its path";
	}
	
	//Problem 13
	randNum1 = createRandom(3,1);
	if (randNum1==1) {
		document.getElementById("prob13-1").innerHTML = "Which value will change when a golf club is held in place vertically compared to horizontally (held at the grip in both situations)?"; 
		prob13answer="a"; 
		document.getElementById("answer13-1").innerHTML = "Torque due to gravity";
		document.getElementById("answer13-2").innerHTML = "Radius of gyration";
		document.getElementById("answer13-3").innerHTML = "Angular momentum";
		document.getElementById("answer13-4").innerHTML = "Angular inertia";
	}
	if (randNum1==2) {
		document.getElementById("prob13-1").innerHTML = "Which value would change as a result of rotating a golf club faster through a similar range of motion?"; prob13answer="c";
		document.getElementById("answer13-1").innerHTML = "Torque due to gravity";
		document.getElementById("answer13-2").innerHTML = "Radius of gyration";
		document.getElementById("answer13-3").innerHTML = "Angular momentum";
		document.getElementById("answer13-4").innerHTML = "Angular inertia";
	}
	if (randNum1==3) {
		document.getElementById("prob13-1").innerHTML = "Which value will change when a javelin is held in place vertically compared to horizontally (held at the end of the javelin in both situations)?";
		prob13answer="a";
		document.getElementById("answer13-1").innerHTML = "Torque due to gravity";
		document.getElementById("answer13-2").innerHTML = "Radius of gyration";
		document.getElementById("answer13-3").innerHTML = "Angular momentum";
		document.getElementById("answer13-4").innerHTML = "Angular inertia";
	}
	
	//Problem 14
	randNum1 = createRandom(21,10);
	randNum1 = randNum1 / 10;
	randNum2 = createRandom(41,40);
	randNum3 = Math.round(randNum2*1000/12.2/60);
	var velocity = randNum2*1000/(randNum3*60)+randNum1;
	var fakevelocity = randNum2*1000/(randNum3*60)-randNum1;
	var fakevelocity2 = randNum2*1000/(randNum3*60);
	var force = 0.5*0.8*1*1.2*velocity*velocity;
	var fakeforce = 0.8*1*1.2*fakevelocity*fakevelocity;
	var fakeforce2 = 0.8*1*1.2*fakevelocity2*fakevelocity2;
	answer1 = Math.round(fakeforce*randNum2*1000);
	answer2 = Math.round(fakeforce2*randNum2*1000);
	answer3 = Math.round(force*randNum2*1000);
	answer4 = Math.round(1.2*force*randNum2*1000);
	document.getElementById("prob14-1").innerHTML = randNum1;
	document.getElementById("prob14-2").innerHTML = randNum2;
	document.getElementById("prob14-3").innerHTML = randNum3;
	document.getElementById("answer14-1").innerHTML = answer1;
	document.getElementById("answer14-2").innerHTML = answer2;
	document.getElementById("answer14-3").innerHTML = answer3;
	document.getElementById("answer14-4").innerHTML = answer4;
	
	//Problem 15
	randNum1 = createRandom(20,50);
	randNum2 = createRandom(30,100);
	randNum2 = randNum2 / 100;
	randNum3 = roundTo(randNum2 *0.6,100);
	answer1 = Math.round(1.1*randNum1*randNum2*randNum2/(randNum3*randNum3));
	answer2 = Math.round(randNum1*randNum2*randNum2/(randNum3*randNum3));
	answer3 = Math.round(0.9*randNum1*randNum2*randNum2/(randNum3*randNum3));
	answer4 = Math.round(0.8*randNum1*randNum2*randNum2/(randNum3*randNum3));
	document.getElementById("prob15-1").innerHTML = randNum1;
	document.getElementById("prob15-2").innerHTML = randNum2;
	document.getElementById("prob15-3").innerHTML = randNum3;
	document.getElementById("answer15-1").innerHTML = answer1;
	document.getElementById("answer15-2").innerHTML = answer2;
	document.getElementById("answer15-3").innerHTML = answer3;
	document.getElementById("answer15-4").innerHTML = answer4;
	
	//Problem 16
	randNum1 = createRandom(101,400);
	randNum2 = createRandom(21,30);
	randNum2 = randNum2/10;
	randNum3 = 0.6;
	answer1 = roundTo(randNum1*randNum2/randNum3,10);
	answer2 = roundTo(-randNum1*randNum2/randNum3,10);
	answer3 = roundTo(randNum1/57.3*randNum2/randNum3,10);
	answer4 = roundTo(-randNum1/57.3*randNum2/randNum3,10);
	var answer5 = roundTo(randNum1/57.3*randNum2/randNum3/2,10);
	var answer6 = roundTo(-randNum1/57.3*randNum2/randNum3/2,10); 
	document.getElementById("prob16-1").innerHTML = randNum1;
	document.getElementById("prob16-2").innerHTML = randNum2;
	document.getElementById("prob16-3").innerHTML = randNum3;
	document.getElementById("answer16-1").innerHTML = answer1;
	document.getElementById("answer16-2").innerHTML = answer2;
	document.getElementById("answer16-3").innerHTML = answer3;
	document.getElementById("answer16-4").innerHTML = answer4;
	document.getElementById("answer16-5").innerHTML = answer5;
	document.getElementById("answer16-6").innerHTML = answer6;
	
	//Problem 17
	randNum1 = createRandom(3,1);
	if (randNum1==1) {
		document.getElementById("prob17-1").innerHTML = "While a sprinter is swinging his recovery leg (the leg that is off the ground), he doesn't flex his knee sufficiently. This action is detrimental to the sprinter's performance because..."; 
		prob17answer="d"; 
		document.getElementById("answer17-1").innerHTML = "it decreases the moment of inertia of the leg about the hip joint, thus speeding up the swing through";
		document.getElementById("answer17-2").innerHTML = "it increases the moment of inertia of the leg about the hip joint, thus speeding up the swing through";
		document.getElementById("answer17-3").innerHTML = "the greater angular momentum created by the partially extended recovery leg causes the sprinter to be less stable";
		document.getElementById("answer17-4").innerHTML = "it increases the moment of inertia of the leg about the hip joint, thus slowing down the swing through";
	}
	if (randNum1==2) {
		document.getElementById("prob17-1").innerHTML = "A tennis players elbow is fully extended during impact with the ball. This is beneficial compared to a partially bent elbow because:"; prob17answer="b";
		document.getElementById("answer17-1").innerHTML = "The torque due to gravity will be increased.";
		document.getElementById("answer17-2").innerHTML = "The linear velocity of the racquet head will be higher as long as the angular velocity is also high.";
		document.getElementById("answer17-3").innerHTML = "The coefficient of restitution will be greater.";
		document.getElementById("answer17-4").innerHTML = "The angular inertia of the racquet will be decreased allowing for a greater angular acceleration.";
	}
	if (randNum1==3) {
		document.getElementById("prob17-1").innerHTML = "Why is an angle of less than 45&deg; desirable for a shot put?";
		prob17answer="d";
		document.getElementById("answer17-1").innerHTML = "This will allow for a smaller amount of air resistance.";
		document.getElementById("answer17-2").innerHTML = "A greater vertical velocity will be obtained with this lower angle providing a greater flight time.";
		document.getElementById("answer17-3").innerHTML = "The angle should be 45&deg; for optimal performance.";
		document.getElementById("answer17-4").innerHTML = "The release height is greater than the landing height allowing for a greater flight time.";
	}
	
	//Problem 18
	randNum1 = createRandom(3,1);
	if (randNum1==1) {
		document.getElementById("prob18-1").innerHTML = "A student performs a vertical jump-and-reach test in which the objective is to reach as high with one hand as possible. At the peak of his flight, the student's knees are flexed. This action is detrimental to the performance of the vertical jump because"; 
		prob18answer="d"; 
		document.getElementById("answer18-1").innerHTML = "the distance between the center of gravity and the outstretched hand is decreased when the knees are flexed";
		document.getElementById("answer18-2").innerHTML = "the height of the center of gravity above the ground is lowered when the knees are flexed";
		document.getElementById("answer18-3").innerHTML = "the height of the center of gravity above the ground is raised when the knees are flexed";
		document.getElementById("answer18-4").innerHTML = "the action is not detrimental to the performance of the vertical jump";
	}
	if (randNum1==2) {
		document.getElementById("prob18-1").innerHTML = "Why should a shot putter utilize a relatively large range of motion during the throw?"; prob18answer="c";
		document.getElementById("answer18-1").innerHTML = "The shot will get a greater velocity without requiring as much kinetic energy.";
		document.getElementById("answer18-2").innerHTML = "Less work will be required to get a high velocity on the shot.";
		document.getElementById("answer18-3").innerHTML = "A greater change in kinetic energy will be generated when the displacement is high as long as force is maintained.";
		document.getElementById("answer18-4").innerHTML = "There will be a smaller requirement for forces to be generated from the lower body.";
	}
	if (randNum1==3) {
		document.getElementById("prob18-1").innerHTML = "A large spin is put on a jump serve in volleyball to accelerate the ball downwards once it passes the net. The topspin can be maximized by.";
		prob18answer="d";
		document.getElementById("answer18-1").innerHTML = "Creating a greater torque with a force on the bottom of the ball.";
		document.getElementById("answer18-2").innerHTML = "Contact the ball at a greater height from the ground.";
		document.getElementById("answer18-3").innerHTML = "Hit with a greater force directed through the ball's center.";
		document.getElementById("answer18-4").innerHTML = "Generating a large torque onto the ball with frictional forces during contact.";
	}
	
	//Problem 19
	randNum1 = createRandom(3,1);
	if (randNum1==1) {
		document.getElementById("prob19-1").innerHTML = "Which is the best description of the purpose of the flight of a ski jump in mechanical terms (where the athlete is going for maximum distance)?";
		prob19answer="b"; 
		document.getElementById("answer19-1").innerHTML = "Maximize height and body positioning, while minimizing air resistance.";
		document.getElementById("answer19-2").innerHTML = "Optimize body positioning for an optimal combination of lift and drag force.";
		document.getElementById("answer19-3").innerHTML = "Minimize air resistance while optimizing body positioning.";
		document.getElementById("answer19-4").innerHTML = "Maximize body angle relative to the ground to maximize lift force.";
	}
	if (randNum1==2) {
		document.getElementById("prob19-1").innerHTML = "Which is the best description of a golf drive for distance in mechanical terms?";
		prob19answer="c";
		document.getElementById("answer19-1").innerHTML = "Minimize fluid mechanics while maximizing speed of the ball.";
		document.getElementById("answer19-2").innerHTML = "Maximize speed and direction while optimizing fluid mechanics of the ball.";
		document.getElementById("answer19-3").innerHTML = "Maximize speed, while optimizing direction and fluid mechanics of the ball.";
		document.getElementById("answer19-4").innerHTML = "Maximize speed, while optimizing direction and minimizing drag and lift forces.";
	}
	if (randNum1==3) {
		document.getElementById("prob19-1").innerHTML = "Which is the best description of a high jump in track and field in mechanical terms?";
		prob19answer="d";
		document.getElementById("answer19-1").innerHTML = "Maximize takeoff velocity while maximizing body rotation over the bar.";
		document.getElementById("answer19-2").innerHTML = "Maximize takeoff velocity and create minimum separation from the hips to center of mass.";
		document.getElementById("answer19-3").innerHTML = "Maximize takeoff velocity and direction while optimizing body positioning.";
		document.getElementById("answer19-4").innerHTML = "Maximize takeoff velocity while optimizing takeoff direction and body positioning.";
	}
	
	//Problem 20
	randNum1 = createRandom(16,30);
	randNum1 = randNum1 / 100;
	randNum2 = createRandom(200,1200);
	var meters = randNum1*0.00001;
	answer1 = Math.round(2*randNum2/meters);
	answer2 = Math.round(0.5*randNum2/meters);
	answer3 = Math.round(1.25*randNum2/meters);
	answer4 = Math.round(randNum2/meters);
	document.getElementById("prob20-1").innerHTML = randNum1;
	document.getElementById("prob20-2").innerHTML = randNum2;
	document.getElementById("answer20-1").innerHTML = numberWithCommas(answer1);
	document.getElementById("answer20-2").innerHTML = numberWithCommas(answer2);
	document.getElementById("answer20-3").innerHTML = numberWithCommas(answer3);
	document.getElementById("answer20-4").innerHTML = numberWithCommas(answer4);
	
	//Problem 21
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob21-1").innerHTML = "What is Bernoulli's principle?"; prob21answer="b"}
	if (randNum1==2) {document.getElementById("prob21-1").innerHTML = "What is the Magnus Effect?"; prob21answer="a"}
	if (randNum1==3) {document.getElementById("prob21-1").innerHTML = "What is surface drag?"; prob21answer="c"}
	
	//Problem 22
	var textanswer1 = "";
	var textanswer2 = "";
	var textanswer3 = "";
	var textanswer4 = "";
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob22-1").innerHTML = "<img src=\"images/discus01.png\">";
		prob22answer="c";
		textanswer1 = "Force & displacement";
		textanswer2 = "Weight & height";
		textanswer3 = "Anthropometrics & position at release";
		textanswer4 = "Velocity prior to release & air resistance";
	}
	if (randNum1==2) {document.getElementById("prob22-1").innerHTML = "<img src=\"images/discus02.png\">";
		prob22answer="a";
		textanswer1 = "Displacement prior to release & Displacement after release";
		textanswer2 = "Strength & Power";
		textanswer3 = "Discus mass & Discus shape";
		textanswer4 = "Velocity prior to release & air resistance";
	}
	if (randNum1==3) {document.getElementById("prob22-1").innerHTML = "<img src=\"images/discus03.png\">";
		prob22answer="b";
		textanswer1 = "Release angle & Release height";
		textanswer2 = "Vertical velocity & Horizontal velocity";
		textanswer3 = "Discus mass & Discus shape";
		textanswer4 = "Magnus effect & Drag force";
	}
	document.getElementById("answer22-1").innerHTML = textanswer1;
	document.getElementById("answer22-2").innerHTML = textanswer2;
	document.getElementById("answer22-3").innerHTML = textanswer3;
	document.getElementById("answer22-4").innerHTML = textanswer4;
		
	//Problem 23
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob23-1").innerHTML = "A series muscle fiber arrangement compared with a parallel arrangement will have:"; prob23answer="c"}
	if (randNum1==2) {document.getElementById("prob23-1").innerHTML = "A parallel muscle fiber arrangement compared with a series arrangement will have:"; prob23answer="a"}
	if (randNum1==3) {document.getElementById("prob23-1").innerHTML = "A series arrangement of muscle fibers compared with a parallel arrangement will have:"; prob23answer="c"}
	
	//Problem 24
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob24-1").innerHTML = "What is true about the force velocity relationship of muscle?";
		prob24answer="c";
		textanswer1 = "As the magnitude of velocity increases, maximum concentric force increases";
		textanswer2 = "As the magnitude of velocity increases, maximum concentric force decreases";
		textanswer3 = "As the magnitude of velocity increases, maximum eccentric force increases";
		textanswer4 = "As the magnitude of velocity increases, maximum eccentric force decreases";
	}
	if (randNum1==2) {document.getElementById("prob24-1").innerHTML = "Which is <b>not</b> true about the force velocity relationship of muscle?";
		prob24answer="b";
		textanswer1 = "As the magnitude of velocity increases, maximum concentric force decreases";
		textanswer2 = "As the magnitude of velocity increases, maximum eccentric force decreases";
		textanswer3 = "As the magnitude of velocity decreases, maximum eccentric force increases";
		textanswer4 = "Isometric activation has the greatest force production";
	}
	if (randNum1==3) {document.getElementById("prob24-1").innerHTML = "What is true about the force velocity relationship of muscle?";
		prob24answer="d";
		textanswer1 = "As the magnitude of velocity increases, maximum eccentric force decreases";
		textanswer2 = "As the magnitude of velocity increases, maximum concentric force increases";
		textanswer3 = "Isometric activation has the greatest force production";
		textanswer4 = "As the magnitude of velocity decreases, maximum concentric force increases.";
	}
	document.getElementById("answer24-1").innerHTML = textanswer1;
	document.getElementById("answer24-2").innerHTML = textanswer2;
	document.getElementById("answer24-3").innerHTML = textanswer3;
	document.getElementById("answer24-4").innerHTML = textanswer4;
	
	//Problem 25
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob25-1").innerHTML = "Which law describes the remodeling ability of human tissues";
		prob25answer="c";
		textanswer1 = "Moore's Law";
		textanswer2 = "Yakovlev's Law";
		textanswer3 = "Davis's Law";
		textanswer4 = "Bernoulli's Law";
	}
	if (randNum1==2) {document.getElementById("prob25-1").innerHTML = "Helmets can decrease pressure to the head from an impact by:";
		prob25answer="a";
		textanswer1 = "Decreasing force to the head and increasing the area over which the force is distributed";
		textanswer2 = "Decreasing force to the head and decreasing the area over which the force is distributed";
		textanswer3 = "Decreasing force to the head only";
		textanswer4 = "Helmets only affect the area over which the force is distributed";
	}
	if (randNum1==3) {document.getElementById("prob25-1").innerHTML = "Wolff's law explains the effect of:";
		prob25answer="d";
		textanswer1 = "Nutritional connections to bone health";
		textanswer2 = "Temperature on bone growth";
		textanswer3 = "Age on bone thickening";
		textanswer4 = "Mechanical stress on bone remodeling";
	}
	document.getElementById("answer25-1").innerHTML = textanswer1;
	document.getElementById("answer25-2").innerHTML = textanswer2;
	document.getElementById("answer25-3").innerHTML = textanswer3;
	document.getElementById("answer25-4").innerHTML = textanswer4;
	
	//Problem 26
	randNum1 = createRandom(3,1);
	if (randNum1==1) {
		prob26answer="a";
		textanswer1 = "Skill level of opponents";
		textanswer2 = "Skeletal alignment";
		textanswer3 = "Bone mineral density";
		textanswer4 = "Motivation";
	}
	if (randNum1==2) {
		prob26answer="c";
		textanswer1 = "Motivation";
		textanswer2 = "Endurance";
		textanswer3 = "Footwear";
		textanswer4 = "Bone mineral density";
	}
	if (randNum1==3) {
		prob26answer="d";
		textanswer1 = "Motivation";
		textanswer2 = "Endurance";
		textanswer3 = "Skeletal alignment";
		textanswer4 = "Playing surface";
	}
	document.getElementById("answer26-1").innerHTML = textanswer1;
	document.getElementById("answer26-2").innerHTML = textanswer2;
	document.getElementById("answer26-3").innerHTML = textanswer3;
	document.getElementById("answer26-4").innerHTML = textanswer4;
	
	//Problem 27
	randNum1 = roundTo(createRandom(100,300)/1000,100);			//k
	randNum2 = roundTo(createRandom(100,700)/1000,100);  		//f
	answer1 = roundTo(0.4*0.4*randNum1*randNum1+0.4*0.4*randNum2*randNum2,100);
	answer2 = roundTo(0.4*randNum1*randNum1+0.4*randNum2*randNum2,100);
	answer3 = roundTo(0.4*randNum1+0.4*randNum2,100);
	answer4 = roundTo(0.8*randNum1*randNum1+0.8*randNum2*randNum2,100);
	document.getElementById("prob27-1").innerHTML = randNum1;
	document.getElementById("prob27-2").innerHTML = randNum2;
	document.getElementById("answer27-1").innerHTML = answer1;
	document.getElementById("answer27-2").innerHTML = answer2;
	document.getElementById("answer27-3").innerHTML = answer3;
	document.getElementById("answer27-4").innerHTML = answer4;
	
	//Problem 28
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob28-1").innerHTML = "The coefficient of drag depends upon which of the following?";
		prob28answer="b";
		textanswer1 = "Shape and size";
		textanswer2 = "Surface material and shape";
		textanswer3 = "Size and velocity";
		textanswer4 = "Surface material only";
	}
	if (randNum1==2) {document.getElementById("prob28-1").innerHTML = "Surface drag is caused by:";
		prob28answer="d";
		textanswer1 = "The size of an object moving through a fluid";
		textanswer2 = "Low pressure building on the back surface";
		textanswer3 = "High pressure building on the front surface";
		textanswer4 = "Friction between the object and the fluid";
	}
	if (randNum1==3) {document.getElementById("prob28-1").innerHTML = "Form drag is caused by:";
		prob28answer="c";
		textanswer1 = "Friction between the object and fluid";
		textanswer2 = "The density of the fluid";
		textanswer3 = "The pressure difference between the front and back of an object moving through a fluid";
		textanswer4 = "Mechanical stress on bone remodeling";
	}
	document.getElementById("answer28-1").innerHTML = textanswer1;
	document.getElementById("answer28-2").innerHTML = textanswer2;
	document.getElementById("answer28-3").innerHTML = textanswer3;
	document.getElementById("answer28-4").innerHTML = textanswer4;
	
	//Problem 29
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob29-1").innerHTML = "Drafting off of another cyclist will change which of the following factors from the drag force equation?";
		prob29answer="d";
		textanswer1 = "A and C<sub>D</sub>";
		textanswer2 = "A and &rho;";
		textanswer3 = "C<sub>D</sub> and &rho;";
		textanswer4 = "&rho; only";
	}
	if (randNum1==2) {document.getElementById("prob29-1").innerHTML = "When a cyclist goes into a tucked position, which of the following factors from the drag force equation will change?";
		prob29answer="a";
		textanswer1 = "A and C<sub>D</sub>";
		textanswer2 = "A and &rho;";
		textanswer3 = "C<sub>D</sub> and &rho;";
		textanswer4 = "A only";
	}
	if (randNum1==3) {document.getElementById("prob29-1").innerHTML = "When a parachute opens, which of the following factors from the drag force equation will change";
		prob29answer="a";
		textanswer1 = "A and C<sub>D</sub>";
		textanswer2 = "A and &rho;";
		textanswer3 = "C<sub>D</sub> and &rho;";
		textanswer4 = "A only";
	}
	document.getElementById("answer29-1").innerHTML = textanswer1;
	document.getElementById("answer29-2").innerHTML = textanswer2;
	document.getElementById("answer29-3").innerHTML = textanswer3;
	document.getElementById("answer29-4").innerHTML = textanswer4;
	
	//Problem 30
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob30-1").innerHTML = "What class of lever is at work when doing bicep curls (imagine the elbow joint as the fulcrum, the elbow flexors creating the effort force and the weight of the dumbbell, forearm, and hand as the resistance force)?"; prob30answer="c";}
	if (randNum1==2) {document.getElementById("prob30-1").innerHTML = "What class of lever is at work around the elbow when doing a bench press (imagine the elbow joint as the fulcrum, the elbow extensors creating the effort force and the weight of the barbell as the resistance force)?"; prob30answer="a";}
	if (randNum1==3) {document.getElementById("prob30-1").innerHTML = "During a pullup, what class of lever is at work around the elbow (imagine the elbow joint as the fulcrum, the biceps brachii creating the effort force and the force at the grip as the resistance force)?"; prob30answer="c";}
	
	//Problem 31
	randNum1 = roundTo(createRandom(100,250)/10,10);		
	randNum2 = roundTo(createRandom(21,110)/100,100);  		
	answer1 = roundTo(randNum1/randNum2,10);
	answer2 = roundTo(1000*randNum2/randNum1,10);
	answer3 = Math.round(randNum1/randNum2*57.3);
	answer4 = Math.round(100*randNum2/randNum1*57.3);
	document.getElementById("prob31-1").innerHTML = randNum1;
	document.getElementById("prob31-2").innerHTML = randNum2;
	document.getElementById("answer31-1").innerHTML = answer1;
	document.getElementById("answer31-2").innerHTML = answer2;
	document.getElementById("answer31-3").innerHTML = answer3;
	document.getElementById("answer31-4").innerHTML = answer4;	
	
	//Problem 32
	randNum1 = createRandom(40,200)/10;
	randNum2 = randNum1+1.1;
	answer1 = roundTo(100*(randNum2-randNum1)/randNum1,10);
	answer2 = roundTo(100*(1+randNum2-randNum1)/randNum1,10);
	answer3 = roundTo(100*(2+randNum2-randNum1)/randNum1,10);
	answer4 = roundTo(100*(3+randNum2-randNum1)/randNum1,10);
	randNum1 = roundTo(randNum1,10);
	randNum2 = roundTo(randNum2,10);
	document.getElementById("prob32-1").innerHTML = randNum1;
	document.getElementById("prob32-2").innerHTML = randNum2;
	document.getElementById("answer32-1").innerHTML = answer1;
	document.getElementById("answer32-2").innerHTML = answer2;
	document.getElementById("answer32-3").innerHTML = answer3;
	document.getElementById("answer32-4").innerHTML = answer4;	
	
	//Intro to problems
	randNum1 = createRandom(3,1);
	var table1 = "";
	if (randNum1==1) {
		table1 = "<table border=\"1\"><tr><td colspan=\"5\"><b>Bench Press Analysis (Lying on back, lower a weight in front of chest while keeping elbows away form the body, then back up)</b></td></tr>";
		table1 = table1 + "<tr><td><b>Joint</b></td><td><b>Phase</b></td><td><b>Joint Action</b></td><td><b>Muscle Activation</b></td><td><b>Active Muscle Group</b></td></tr>";
		table1 = table1 + "<tr><td>Shoulder</td><td>Down</td><td><b>33</b></td><td><b>34</b></td><td><b>35</b></td></tr>"
		table1 = table1 + "<tr><td> </td><td>Up</td><td><b>36</b></td><td>Concentric</td><td>Horizontal Adductor Muscles</td></tr>"
		table1 = table1 + "<tr><td>Elbow</td><td>Down</td><td>Flexion</td><td><b>37</b></td><td><b>38</b></td></tr>"
		table1 = table1 + "<tr><td> </td><td>Up</td><td><b>39</b></td><td><b>40</b></td><td>Extensor Muscles</td></tr>"
		table1 = table1 + "</table>"
		document.getElementById("table-1").innerHTML = table1;
	}
	if (randNum1==2) {
		table1 = "<table border=\"1\"><tr><td colspan=\"5\"><b>Squat (Start standing with weight on shoulders, lower body by bending at hip, knee, and ankle, then back up)</b></td></tr>";
		table1 = table1 + "<tr><td><b>Joint</b></td><td><b>Phase</b></td><td><b>Joint Action</b></td><td><b>Muscle Activatino</b></td><td><b>Active Muscle Group</b></td></tr>";
		table1 = table1 + "<tr><td>Hip</td><td>Down</td><td><b>33</b></td><td><b>34</b></td><td><b>35</b></td></tr>"
		table1 = table1 + "<tr><td> </td><td>Up</td><td><b>36</b></td><td>Concentric</td><td>Extensor Muscles</td></tr>"
		table1 = table1 + "<tr><td>Ankle</td><td>Down</td><td>Dorsiflexion</td><td><b>37</b></td><td><b>38</b></td></tr>"
		table1 = table1 + "<tr><td> </td><td>Up</td><td><b>39</b></td><td><b>40</b></td><td>Plantar Flexor Muscles</td></tr>"
		table1 = table1 + "</table>"
		document.getElementById("table-1").innerHTML = table1;
	}
	if (randNum1==3) {
		table1 = "<table border=\"1\"><tr><td colspan=\"5\"><b>Squat (Start standing with weight on shoulders, lower body by bending at hip, knee, and ankle, then back up)</b></td></tr>";
		table1 = table1 + "<tr><td><b>Joint</b></td><td><b>Phase</b></td><td><b>Joint Action</b></td><td><b>Muscle Activation</b></td><td><b>Active Muscle Group</b></td></tr>";
		table1 = table1 + "<tr><td>Hip</td><td>Down</td><td><b>33</b></td><td>Eccentric</td><td>Extensor Muscles</td></tr>"
		table1 = table1 + "<tr><td> </td><td>Up</td><td><b>34</b></td><td><b>35</b></td><td><b>36</b></td></tr>"
		table1 = table1 + "<tr><td>Ankle</td><td>Down</td><td><b>37</b></td><td><b>38</b></td><td>Plantar Flexor Muscles</td></tr>"
		table1 = table1 + "<tr><td> </td><td>Up</td><td><b>39</b></td><td>Concentric</td><td><b>40</b></td></tr>"
		table1 = table1 + "</table>"
		document.getElementById("table-1").innerHTML = table1;
	}
	//Problem 33
	if (randNum1==1) {
		document.getElementById("answer33-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer33-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer33-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer33-4").innerHTML = "Horizontal Adductor Muscles";
		prob33answer="a";
	}
	if (randNum1==2) {
		document.getElementById("answer33-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer33-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer33-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer33-4").innerHTML = "Plantar Flexor Muscles";
		prob33answer="a";
	}
	if (randNum1==3) {
		document.getElementById("answer33-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer33-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer33-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer33-4").innerHTML = "Plantar Flexor Muscles";
		prob33answer="a";
	}

	//Problem 34
	if (randNum1==1) {
		document.getElementById("answer34-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer34-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer34-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer34-4").innerHTML = "Horizontal Adductor Muscles";
		prob34answer="b";
	}
	if (randNum1==2) {
		document.getElementById("answer34-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer34-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer34-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer34-4").innerHTML = "Plantar Flexor Muscles";
		prob34answer="f";
	}
	if (randNum1==3) {
		document.getElementById("answer34-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer34-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer34-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer34-4").innerHTML = "Plantar Flexor Muscles";
		prob34answer="f";
	}

	//Problem 35
	if (randNum1==1) {
		document.getElementById("answer35-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer35-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer35-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer35-4").innerHTML = "Horizontal Adductor Muscles";
		prob35answer="e";
	}
	if (randNum1==2) {
		document.getElementById("answer35-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer35-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer35-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer35-4").innerHTML = "Plantar Flexor Muscles";
		prob35answer="h";
	}
	if (randNum1==3) {
		document.getElementById("answer35-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer35-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer35-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer35-4").innerHTML = "Plantar Flexor Muscles";
		prob35answer="h";
	}

	//Problem 36
	if (randNum1==1) {
		document.getElementById("answer36-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer36-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer36-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer36-4").innerHTML = "Horizontal Adductor Muscles";
		prob36answer="h";
	}
	if (randNum1==2) {
		document.getElementById("answer36-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer36-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer36-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer36-4").innerHTML = "Plantar Flexor Muscles";
		prob36answer="b";
	}
	if (randNum1==3) {
		document.getElementById("answer36-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer36-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer36-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer36-4").innerHTML = "Plantar Flexor Muscles";
		prob36answer="b";
	}

	//Problem 37
	if (randNum1==1) {
		document.getElementById("answer37-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer37-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer37-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer37-4").innerHTML = "Horizontal Adductor Muscles";
		prob37answer="c";
	}
	if (randNum1==2) {
		document.getElementById("answer37-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer37-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer37-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer37-4").innerHTML = "Plantar Flexor Muscles";
		prob37answer="f";
	}
	if (randNum1==3) {
		document.getElementById("answer37-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer37-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer37-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer37-4").innerHTML = "Plantar Flexor Muscles";
		prob37answer="f";
	}

	//Problem 38
	if (randNum1==1) {
		document.getElementById("answer38-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer38-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer38-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer38-4").innerHTML = "Horizontal Adductor Muscles";
		prob38answer="f";
	}
	if (randNum1==2) {
		document.getElementById("answer38-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer38-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer38-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer38-4").innerHTML = "Plantar Flexor Muscles";
		prob38answer="j";
	}
	if (randNum1==3) {
		document.getElementById("answer38-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer38-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer38-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer38-4").innerHTML = "Plantar Flexor Muscles";
		prob38answer="j";
	}

	//Problem 39
	if (randNum1==1) {
		document.getElementById("answer39-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer39-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer39-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer39-4").innerHTML = "Horizontal Adductor Muscles";
		prob39answer="d";
	}
	if (randNum1==2) {
		document.getElementById("answer39-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer39-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer39-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer39-4").innerHTML = "Plantar Flexor Muscles";
		prob39answer="d";
	}
	if (randNum1==3) {
		document.getElementById("answer39-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer39-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer39-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer39-4").innerHTML = "Plantar Flexor Muscles";
		prob39answer="d";
	}

	//Problem 40
	if (randNum1==1) {
		document.getElementById("answer40-1").innerHTML = "Horizontal Abduction";
		document.getElementById("answer40-2").innerHTML = "Horizontal Adduction";
		document.getElementById("answer40-3").innerHTML = "Horizontal Abductor Muscles";
		document.getElementById("answer40-4").innerHTML = "Horizontal Adductor Muscles";
		prob40answer="j";
	}
	if (randNum1==2) {
		document.getElementById("answer40-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer40-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer40-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer40-4").innerHTML = "Plantar Flexor Muscles";
		prob40answer="e";
	}
	if (randNum1==3) {
		document.getElementById("answer40-1").innerHTML = "Dorsiflexion";
		document.getElementById("answer40-2").innerHTML = "Plantar Flexion";
		document.getElementById("answer40-3").innerHTML = "Dorsiflexor Muscles";
		document.getElementById("answer40-4").innerHTML = "Plantar Flexor Muscles";
		prob40answer="e";
	}

	//Problem 41
	randNum1 = createRandom(3,1);
	if (randNum1==1) {document.getElementById("prob41-1").innerHTML = "Which of the following is not a limitation of surface EMG measurements?";
		prob41answer="d";
		textanswer1 = "Electrodes move with the skin rather than with motor units";
		textanswer2 = "Signal loss occurs due to tissues between the muscle and electrodes";
		textanswer3 = "In many areas, it is impossible to isolate just one muscle";
		textanswer4 = "There is an unpredicatable delay between muscle activity and reception of that signal by the electrodes";
	}
	if (randNum1==2) {document.getElementById("prob41-1").innerHTML = "Which of the following is not a use of EMG measurements?";
		prob41answer="a";
		textanswer1 = "Determining blood flow to muscle";
		textanswer2 = "Indications of fatigue";
		textanswer3 = "Determining how activated a muscle is";
		textanswer4 = "Checking the frequency of muscle signals";
	}
	if (randNum1==3) {document.getElementById("prob41-1").innerHTML = "Which of the following is not a limitation of surface EMG measurements?";
		prob41answer="d";
		textanswer1 = "Electrodes move with the skin rather than with motor units";
		textanswer2 = "Signal loss occurs due to tissues between the muscle and electrodes";
		textanswer3 = "In many areas, it is impossible to isolate just one muscle";
		textanswer4 = "There is an unpredicatable delay between muscle activity and reception of that signal by the electrodes";
	}
	document.getElementById("answer41-1").innerHTML = textanswer1;
	document.getElementById("answer41-2").innerHTML = textanswer2;
	document.getElementById("answer41-3").innerHTML = textanswer3;
	document.getElementById("answer41-4").innerHTML = textanswer4;		

	
	answerKey();
}

function answerKey() {
	var key = "";
	key = key + "<b>1.</b> b<br>";
	key = key + "<b>2.</b> d<br>";
	key = key + "<b>3.</b> " + prob3answer + "<br>";
	key = key + "<b>4.</b> " + prob4answer + "<br>";
	key = key + "<b>5.</b> " + prob5answer + "<br>";
	key = key + "<b>6.</b> d<br>";
	key = key + "<b>7.</b> " + prob7answer + "<br>";
	key = key + "<b>8.</b> b<br>";
	key = key + "<b>9.</b> a<br>";
	key = key + "<b>10.</b> d<br>";
	key = key + "<b>11.</b> " + prob11answer + "<br>";
	key = key + "<b>12.</b> " + prob12answer + "<br>";
	key = key + "<b>13.</b> " + prob13answer + "<br>";
	key = key + "<b>14.</b> c<br>";
	key = key + "<b>15.</b> b<br>";
	key = key + "<b>16.</b> d<br>";
	key = key + "<b>17.</b> " + prob17answer + "<br>";
	key = key + "<b>18.</b> " + prob18answer + "<br>";
	key = key + "<b>19.</b> " + prob19answer + "<br>";
	key = key + "<b>20.</b> d<br>";
	key = key + "<b>21.</b> " + prob21answer + "<br>";
	key = key + "<b>22.</b> " + prob22answer + "<br>";
	key = key + "<b>23.</b> " + prob23answer + "<br>";
	key = key + "<b>24.</b> " + prob24answer + "<br>";
	key = key + "<b>25.</b> " + prob25answer + "<br>";
	key = key + "<b>26.</b> " + prob26answer + "<br>";
	key = key + "<b>27.</b> b<br>";
	key = key + "<b>28.</b> " + prob28answer + "<br>";
	key = key + "<b>29.</b> " + prob29answer + "<br>";
	key = key + "<b>30.</b> " + prob30answer + "<br>";
	key = key + "<b>31.</b> c<br>";
	key = key + "<b>32.</b> a<br>";
	key = key + "<b>33.</b> " + prob33answer + "<br>";
	key = key + "<b>34.</b> " + prob34answer + "<br>";
	key = key + "<b>35.</b> " + prob35answer + "<br>";
	key = key + "<b>36.</b> " + prob36answer + "<br>";
	key = key + "<b>37.</b> " + prob37answer + "<br>";
	key = key + "<b>38.</b> " + prob38answer + "<br>";
	key = key + "<b>39.</b> " + prob39answer + "<br>";
	key = key + "<b>40.</b> " + prob40answer + "<br>";
	key = key + "<b>41.</b> " + prob41answer + "<br>";
	
	
	document.getElementById("answerkey").innerHTML = key;
	
}

function createRandom(range,lower) {
	return Math.floor(Math.random() * range) + lower;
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

function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}