(function() {
	"use strict";
  var questions = [{
    question: "Drafting off a cyclist changes which factors in the drag force equation.",
    choices: [" A: Drag coefficient", " B: Area", " C: Density", " D: Velocity", " E: Density and Velocity", "F: Density and Drag coefficient"],
    correctAnswer: 4
  }, {
    question: "If the density of an object is less than the density of a fluid...",
    choices: [" A: It will sink", " B: It will float", " C: It will stay in place and not sink or float"],
    correctAnswer: 1
  }, {
    question: "Bernoulli's Principle tells...",
    choices: [" A: Faster moving fluids exert less pressure laterally than slower", " B: Slower moving fluids exert less pressure laterally than faster", " C: Faster moving fluids exert less pressure longitudinally than slower", " D: Slower moving fluids exert less pressure longitudinally than faster"],
    correctAnswer: 0
  }, {
    question: "Terminal velocity requires...",
    choices: [" A: The sum of forces other than gravity are greater than gravity", " B: The sum of forces other than gravity a less than gravity", " C: The sum of all forces are in equilibrium", " D: The sum of all forces other than gravity are in equilibrium"],
    correctAnswer: 2
	  }, {
    question: "Air density is based upon",
    choices: [" A: Air pressure", " B: Temperature", " C: Humidity", " D: All of the above"],
    correctAnswer: 3
  }, {
    question: "The effect from molecules of a fluid being slowed more on one side than another of a spinning object is called:",
    choices: [" A: The Magnus Effect", " B: Bernoulli's Effect", " C: Archimedes Principle", " D: Ibigawa's Effect"],
    correctAnswer: 0
		
}];

  var ALERT_TITLE = "Oops!";
  var ALERT_BUTTON_TEXT = "Ok";
  var prevQuestion = 0;
  var questionCounter = 0; //Tracks question number
  var selections = []; //Array containing user choices
  var quiz = $('#quiz'); //Quiz div object
  
  // Display initial question
  displayNext();
  
  // Click handler for the 'next' button
  $('#next').on('click', function (e) {
	e.preventDefault();
    prevQuestion = questionCounter-1;
    // Suspend click listener during fade animation
    if(quiz.is(':animated')) {        
      return false;
    }
    choose();
    
    // If no user selection, progress is stopped
    if (isNaN(selections[questionCounter])) {
      alert('Please make a selection!');
    } else {
      questionCounter++;
      displayNext();
    }
  });
  
  // Click handler for the 'prev' button
  $('#prev').on('click', function (e) {
    e.preventDefault();
    prevQuestion = questionCounter+1;
    if(quiz.is(':animated')) {
      return false;
    }
    choose();
    questionCounter--;
    displayNext();
  });
  
  // Click handler for the 'Start Over' button
  $('#start').on('click', function (e) {
    e.preventDefault();
    
    if(quiz.is(':animated')) {
      return false;
    }
    questionCounter = 0;
    selections = [];
    displayNext();
    $('#start').hide();
  });
  
  // Animates buttons on hover
  $('.cqbutton').on('mouseenter', function () {
    $(this).addClass('active');
  });
  $('.cqbutton').on('mouseleave', function () {
    $(this).removeClass('active');
  });
  
  // Creates and returns the div that contains the questions and 
  // the answer selections
  function createQuestionElement(index) {
    var qElement = $('<div>', {
      id: 'question'
    });
    
    var header = $('<h3>Question ' + (index + 1) + ':</h3>');
    qElement.append(header);
    
    var question = $('<p>').append(questions[index].question);
    qElement.append(question);
    
    var radioButtons = createRadios(index);
    qElement.append(radioButtons);
    
    return qElement;
  }
  
  // Creates a list of the answer choices as radio inputs
  function createRadios(index) {
    var radioList = $('<ul style="list-style: none; padding-left:0;">');
    var item;
    var input = '';
    for (var i = 0; i < questions[index].choices.length; i++) {
      item = $('<li>');
      input = '<input style="padding-left:0;" type="radio" name="answer" value=' + i + ' />';
      input += questions[index].choices[i];
      item.append(input);
      radioList.append(item);
    }
    return radioList;
  }
  
  // Reads the user selection and pushes the value to an array
  function choose() {
    selections[questionCounter] = +$('input[name="answer"]:checked').val();
	  if (prevQuestion<questionCounter) {
		  if (selections[questionCounter] === questions[questionCounter].correctAnswer) {
			  ALERT_TITLE = "Great!";
			  alert("Correct!");
		  }
		  else
		  {
			  ALERT_TITLE = "Oops!";
			  alert("The correct answer was: " + questions[questionCounter].choices[questions[questionCounter].correctAnswer]);
		  }
	  }
  }
  
  
  // Displays next requested element
  function displayNext() {
    quiz.fadeOut(function() {
      $('#question').remove();
      
      if(questionCounter < questions.length){
        var nextQuestion = createQuestionElement(questionCounter);
        quiz.append(nextQuestion).fadeIn();
        if (!(isNaN(selections[questionCounter]))) {
          $('input[value='+selections[questionCounter]+']').prop('checked', true);
        }
        
        // Controls display of 'prev' button
        if(questionCounter === 1){
          $('#prev').show();
        } else if(questionCounter === 0){
          
          $('#prev').hide();
          $('#next').show();
        }
      }else {
        var scoreElem = displayScore();
        quiz.append(scoreElem).fadeIn();
        $('#next').hide();
        $('#prev').hide();
        $('#start').show();
      }
    });
  }
  
  // Computes score and returns a paragraph element to be displayed
  function displayScore() {
    var score = $('<p>',{id: 'question'});
    
    var numCorrect = 0;
    for (var i = 0; i < selections.length; i++) {
      if (selections[i] === questions[i].correctAnswer) {
        numCorrect++;
      }
    }
    
    score.append('You got ' + numCorrect + ' questions out of ' +
                 questions.length + ' right!!!');
    return score;
  }
  


if(document.getElementById) {
    window.alert = function(txt) {
        createCustomAlert(txt);
    }
}

  function createCustomAlert(txt) {
    var d = document;

    if(d.getElementById("modalContainer")) return;

    var mObj = d.getElementsByTagName("body")[0].appendChild(d.createElement("div"));
    mObj.id = "modalContainer";
    mObj.style.height = d.documentElement.scrollHeight + "px";

    var alertObj = mObj.appendChild(d.createElement("div"));
    alertObj.id = "alertBox";
    if(d.all && !window.opera) alertObj.style.top = document.documentElement.scrollTop + "px";
    alertObj.style.left = (d.documentElement.scrollWidth - alertObj.offsetWidth)/2 + "px";
    alertObj.style.visiblity="visible";

    var h1 = alertObj.appendChild(d.createElement("h1"));
    h1.appendChild(d.createTextNode(ALERT_TITLE));

    var msg = alertObj.appendChild(d.createElement("p"));
    //msg.appendChild(d.createTextNode(txt));
    msg.innerHTML = txt;

    var btn = alertObj.appendChild(d.createElement("a"));
    btn.id = "closeBtn";
    btn.appendChild(d.createTextNode(ALERT_BUTTON_TEXT));
    btn.href = "#";
    btn.focus();
    btn.onclick = function() { removeCustomAlert();return false; };

    alertObj.style.display = "block";

}

function removeCustomAlert() {
    document.getElementsByTagName("body")[0].removeChild(document.getElementById("modalContainer"));
}



})();