(function(){
  "use strict";
var definitions;
var divIndex = 0;
var finished = false;
	
function loadDictionary () {
    $.getJSON('dictionary/definitions.json', function (data) {
        definitions = data;
        var reg = /glossary\.php/;
        if (reg.test(window.location.href)) {
			if (finished==false) {
				createGlossary();
				finished=true;
			}
           
        } else {
            parseDefinitions();
        }
    });
}

function parseDefinitions () {
    $('.Definitions').click(displayDefinition);
    $('.Definitions').css('cursor', 'pointer');
}

function displayDefinition (event) {
    var word = event.target.innerHTML.toString().toLowerCase();
    var definition = null;
    if (word in definitions) {
        definition = definitions[word];
		if (definition.slice(-11) == "##midterm##") { definition = definition.slice(0, -11); }
    } else if (word.charAt(word.length-1) === 's') {
        word = word.substr(0,word.length-1);
        if (word in definitions) {
            definition = definitions[word];
			if (definition.slice(-11) == "##midterm##") { definition = definition.slice(0, -11); }
        }
    }
    if (definition) {
        var coords = getCursorCoords(event);
        createDefinitionDiv(word, definition, coords);
    }
}

function createDefinitionDiv (word, definition, coords) {
    var id = 'definition_' + divIndex++;
    var defDiv = document.createElement('div');
    defDiv.className = 'definition_box';
    defDiv.style.top = coords.y + 'px';
    defDiv.style.left = coords.x + 'px';
    defDiv.innerHTML = "<strong>" + word + " :</strong><br />" + definition;
    var closeDiv = document.createElement('div');
    closeDiv.className = 'definition_box_close';
    $(closeDiv).click(hideDefinitionDiv);
    $(defDiv).prepend(closeDiv);
    $(document.body).append(defDiv);
    $(defDiv).show('normal');
}

function getCursorCoords (event) {
    var coords = {'x': 0, 'y': 0};
    /*
    if ('pageX' in event && 'pageY' in event) {
    */
        coords.x = event.pageX;
        coords.y = event.pageY;
    /*
    } else {
        coords.x = event.clientX + window.scrollX;
        coords.y = event.clientY + window.scrollY;
    }
     */
    return coords;
}

function hideDefinitionDiv (event) {
    $(event.target).parent().hide('normal');
}

function createGlossary () {
    var terms = [];
    var definition, i, term;
    var g = "";
	$('#glossary').innerHTML = "";
	
    for (term in definitions) {
        terms.push(term);
    }
    terms.sort();
		g = $('#glossary');
    for (i = 0; i < terms.length; i++) {
		
        term = terms[i];
        definition = definitions[term];
		if (definition.slice(-11) == "##midterm##") {
			definition = definition.slice(0, -11);
			g.append('<dt>' + term + '</dt><dd><i>' + definition + '</i></dd>');
		}
		else
			{
				g.append('<dt>' + term + '</dt><dd>' + definition + '</dd>');
			}
        
    }

	
}

	
window.onload = function() {
if(document.readyState == 'complete') {
loadDictionary();
}
};
	
//$(document).ready(loadDictionary);
})();