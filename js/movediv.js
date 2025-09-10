var boolWeight = false;
var boolVel = false;
var boolFriction = false;
var boolCoef = false;
var weightShown = false;
var velShown = false;
var frictionShown = false;
var coefShown = false;

function moveToValues(element, values) {
    var elem = document.getElementById(element);
    var rect = elem.getBoundingClientRect();
    var opac = 1;
    var hpos = rect.left;
    if (element == "valWeight") {
        boolWeight = true;
    }
    if (element == "valCoef") {
        boolCoef = true;
    }
    if (element == "valFriction") {
        boolFriction = true;
    }
    if (element == "valVel") {
        boolVel = true;
    }

    var id = setInterval(frame, 5);
    document.getElementById(element).style.flexGrow = "5";

    var boxopen = document.getElementById(element);
    boxopen.style.animation = "rotate 2s";
    boxopen.style.webkitAnimation = "rotate 2s";
    boxopen.style.animation = "scale 2s";
    boxopen.style.webkitAnimation = "scale 2s";

    function frame() {
        if (hpos > 400) {
            elem.style.opacity = 0;
            clearInterval(id);
            addValue(values);
        } else {
            if (hpos > 300) {
                opac = opac - 0.01;
                if (opac >= 0) {
                    elem.style.opacity = opac;
                }
            }
            hpos++;
            elem.style.left = hpos + "px";
        }
    }
}



function addValue(values) {
    document.getElementById("known").innerHTML = document.getElementById("known").innerHTML + values;
    addEquations();
}

function addEquations() {
    if (boolWeight == true && weightShown == false) {
        document.getElementById('equationlist').innerHTML = document.getElementById('equationlist').innerHTML + "W=mg<br>";
        weightShown = true;
        tempAlert("Since we know the weight in pounds,<br>we can also convert to get the weight<br>in Newtons and the mass in kilograms.", 10000);
    }

    if (boolCoef == true && coefShown == false && frictionShown == false) {
        document.getElementById('equationlist').innerHTML = document.getElementById('equationlist').innerHTML + "F = &mu;N<br>";
        coefShown = true;
    }
    if (boolFriction == true && coefShown == false && frictionShown == false) {
        document.getElementById('equationlist').innerHTML = document.getElementById('equationlist').innerHTML + "F = &mu;N<br>";
        frictionShown = true;
    }
    addResults();
}

function addResults() {
    if (boolWeight == true && boolCoef == true) {
        document.getElementById('resultlist').innerHTML = "F = 0.27(445N) = 120N<br>";
        weightShown = true;
    }
    if (boolWeight == true && boolCoef == false) {
        document.getElementById('resultlist').innerHTML = "F = &mu;(445N) = ?<br>";
        weightShown = true;
    }
    if (boolWeight == false && boolCoef == true) {
        document.getElementById('resultlist').innerHTML = "F = 0.27(N) = ?<br>";
        weightShown = true;
    }
}

function tempAlert(msg, duration) {
    var el = document.createElement("div");
    el.setAttribute("style", "position:absolute; top:400px; left:320px; width:280px; background-color:white;");
    el.innerHTML = msg;
    setTimeout(function() {
        el.parentNode.removeChild(el);
    }, duration);
    document.body.appendChild(el);
}