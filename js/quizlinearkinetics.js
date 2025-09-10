(function() {
	"use strict";
  var questions = [{
    question: "Which of Newton's Laws of Motion can be described by 'action-reaction'?",
    choices: [" A: 1st", " B: 2nd", " C: 3rd"],
    correctAnswer: 2
  }, {
    question: "Which of Newton's Laws of Motion can be described by 'F=ma'?",
    choices: [" A: 1st", " B: 2nd", " C: 3rd"],
    correctAnswer: 1
  }, {
    question: "Which of Newton's Laws of Motion can be described by 'inertia'?",
    choices: [" A: 1st", " B: 2nd", " C: 3rd"],
    correctAnswer: 0
  }, {
    question: "Which of the following is linear momentum conserved in?",
    choices: [" A: A diver while airborne", " B: An airplane with all forces in equilibrium", " C: A baseball being hit by a bat", " D: Both A and B"],
    correctAnswer: 1
  }, {
    question: "How could an object be moving if no external forces are acting upon it?",
    choices: [" A: Internal forces could keep it moving", " B: This is impossible", " C: If it is moving already, Newton's 1st law says it will keep moving even without external forces"],
    correctAnswer: 2
  }, {
    question: "In order to change direction of motion of an object, this type of force must be applied:",
    choices: [" A: External", " B: Internal", " C: Any external or internal force"],
    correctAnswer: 0
  }, {
    question: "Which is an example of an object with a constant velocity, but no external forces being applied?",
    choices: [" A: A gymnast while in the air", " B: A bullet immediately after leaving a gun", " C: An airplane with all forces in equilibrium"],
    correctAnswer: 2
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